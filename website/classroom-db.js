/* Classroom data layer — schools, classes, assignments, work, grades and school question banks.
   Everything personal or school-owned is encrypted on the device with the school's / class's key (school-vault.js)
   BEFORE it is stored, so the storage backend — and the app owner — only ever holds ciphertext.

   One domain layer, two storage backends with the same five calls (get / set / del / list / group):
     local    — this browser's storage (demo, single shared device)
     firebase — Firestore + Firebase Auth (teachers: Google sign-in, students: anonymous, nickname only)

   Paths
     schools/{id}                      {id, created, adminUid, verifier, nameBox}
     schools/{id}/private/invite       {token}                                  — teachers of the school only
     schools/{id}/teachers/{uid}       {uid, role, joined, token, nameBox, wrap} — wrap = school key under the teacher's passphrase
     schools/{id}/bank/{qid}           {id, updated, by, box}                   — school-only question bank
     classes/{code}                    {code, school, teacherUid, created, secretBox, nameBox, verifier}
     classes/{code}/members/{sid}      {sid, uid, joined, nickBox}
     classes/{code}/assignments/{id}   {id, created, box}
     classes/{code}/work/{aid_sid}     {aid, sid, uid, updated, box}
     classes/{code}/grades/{aid_sid}   {uid, items:{idx: box}}                                                        */
window.ClassDB = (() => {
  const V = window.Vault;
  const newCode = n => V.code(n || 6);
  const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const clean = o => JSON.parse(JSON.stringify(o));
  const isObj = x => x && typeof x === 'object' && !Array.isArray(x) && !('ct' in x);
  const deepMerge = (a, b) => { const o = { ...(a || {}) }; Object.entries(b || {}).forEach(([k, v]) => { o[k] = isObj(v) && isObj(o[k]) ? deepMerge(o[k], v) : v; }); return o; };

  /* ---------------- storage: local ---------------- */
  const LK = 'pa_vault_db';
  function localStore() {
    let S, held = false; const load = () => { if (held && S) return S; try { S = JSON.parse(localStorage.getItem(LK)) || {}; } catch (e) { S = {}; } S.docs = S.docs || {}; return S; };
    const save = () => { if (held) return; try { localStorage.setItem(LK, JSON.stringify(S)); } catch (e) { console.warn('storage full', e); } };
    load();
    return {
      mode: 'local', ready: async () => true,
      uid: () => S.teacherOn ? 'local-teacher' : 'local-student',
      teacher: () => S.teacherOn ? { uid: 'local-teacher', name: 'Teacher' } : null,
      signIn: async pin => { load(); if (!S.pin) { if (!/^\d{4}$/.test(pin || '')) throw new Error('Choose a 4-digit teacher PIN'); S.pin = CR.hash('t' + pin); } else if (S.pin !== CR.hash('t' + pin)) throw new Error('Wrong PIN'); S.teacherOn = 1; save(); },
      signOut: async () => { load(); S.teacherOn = 0; save(); },
      hasPin: () => { load(); return !!S.pin; },
      get: async p => { load(); return S.docs[p] ? clean(S.docs[p]) : null; },
      set: async (p, d, merge) => { load(); S.docs[p] = merge ? deepMerge(S.docs[p], clean(d)) : clean(d); save(); },
      del: async p => { load(); Object.keys(S.docs).forEach(k => { if (k === p || k.startsWith(p + '/')) delete S.docs[k]; }); save(); },
      list: async (col, where) => { load(); const pre = col + '/'; return Object.entries(S.docs).filter(([k, v]) => k.startsWith(pre) && !k.slice(pre.length).includes('/') && Object.entries(where || {}).every(([f, x]) => v[f] === x)).map(([k, v]) => ({ id: k.slice(pre.length), ...clean(v) })); },
      group: async (name, where) => { load(); return Object.entries(S.docs).filter(([k, v]) => k.split('/').slice(-2, -1)[0] === name && Object.entries(where || {}).every(([f, x]) => v[f] === x)).map(([k, v]) => ({ path: k, ...clean(v) })); },
      hold: on => { if (on) { load(); held = true; } else { held = false; save(); } },
      _raw: () => (held ? S : load(), S)
    };
  }
  /* ---------------- storage: Firebase ---------------- */
  function firebaseStore(cfg) {
    const VER = '10.12.2', B = 'https://www.gstatic.com/firebasejs/' + VER + '/';
    let fb, auth, db, F, A, user, readyP;
    async function ready() { if (readyP) return readyP; readyP = (async () => {
      const app = await import(B + 'firebase-app.js'); A = await import(B + 'firebase-auth.js'); F = await import(B + 'firebase-firestore.js');
      fb = app.initializeApp(cfg); auth = A.getAuth(fb); db = F.getFirestore(fb);
      await new Promise(r => { const off = A.onAuthStateChanged(auth, u => { user = u; off(); r(); }); });
      if (!user) user = (await A.signInAnonymously(auth)).user;
      A.onAuthStateChanged(auth, u => { user = u; }); return true; })(); return readyP; }
    const d = p => F.doc(db, ...p.split('/')), c = p => F.collection(db, ...p.split('/'));
    return {
      mode: 'firebase', ready,
      uid: () => user && user.uid,
      teacher: () => user && !user.isAnonymous ? { uid: user.uid, name: user.displayName || 'Teacher' } : null,
      signIn: async () => { await ready(); user = (await A.signInWithPopup(auth, new A.GoogleAuthProvider())).user; },
      signOut: async () => { await ready(); await A.signOut(auth); user = (await A.signInAnonymously(auth)).user; },
      hasPin: () => true,
      get: async p => { await ready(); try { const s = await F.getDoc(d(p)); return s.exists() ? s.data() : null; } catch (e) { return null; } },
      set: async (p, data, merge) => { await ready(); await F.setDoc(d(p), clean(data), merge ? { merge: true } : undefined); },
      del: async p => { await ready(); await F.deleteDoc(d(p)); },
      list: async (col, where) => { await ready(); let q = c(col); const w = Object.entries(where || {}); if (w.length) q = F.query(q, ...w.map(([f, x]) => F.where(f, '==', x))); return (await F.getDocs(q)).docs.map(x => ({ id: x.id, ...x.data() })); },
      group: async (name, where) => { await ready(); const q = F.query(F.collectionGroup(db, name), ...Object.entries(where || {}).map(([f, x]) => F.where(f, '==', x))); return (await F.getDocs(q)).docs.map(x => ({ path: x.ref.path, ...x.data() })); }
    };
  }
  const cfg = (window.CLASSROOM_CONFIG || {}).firebase || {};
  const native = !!(window.APP && APP.native);
  const canLive = cfg.apiKey && (native || (/^https?:$/.test(location.protocol) && !/claude|anthropic|claudeusercontent/.test(location.hostname)));
  const st = canLive ? firebaseStore(cfg) : localStore();

  /* ---------------- keys ---------------- */
  const schoolKey = id => { const s = V.ring.school(id || V.ring.current()); return s && s.key; };
  const SID = () => V.ring.current();
  const ckCache = {};
  async function classKey(code, doc) {
    code = V.norm(code); if (ckCache[code]) return ckCache[code];
    const r = V.ring.cls(code); if (r && r.key) return (ckCache[code] = r.key);
    doc = doc || await st.get('classes/' + code); if (!doc) throw new Error('Class not found');
    const Ks = schoolKey(doc.school); if (!Ks) throw new Error('This device does not hold the key for that class');
    const s = await V.dec(Ks, doc.secretBox); const k = await V.classKey(code, s.secret); ckCache[code] = k; return k; }

  /* ---------------- schools ---------------- */
  async function createSchool({ name, adminName, pass }) {
    if (!name) throw new Error('Enter the school name'); if (!pass || pass.length < 10) throw new Error('Use a passphrase of at least 10 characters');
    await st.ready(); const K = V.newKey(), id = 'S' + newCode(7), token = newCode(10), uid = st.uid();
    await st.set('schools/' + id, { id, created: Date.now(), adminUid: uid, verifier: await V.enc(K, 'ok'), nameBox: await V.enc(K, name) });
    await st.set('schools/' + id + '/private/invite', { token });
    await st.set('schools/' + id + '/teachers/' + uid, { uid, role: 'admin', joined: Date.now(), token, nameBox: await V.enc(K, adminName || 'School admin'), wrap: await V.wrap(pass, K) });
    V.ring.putSchool(id, { key: K, name, role: 'admin' }); V.ring.setCurrent(id);
    return { id, name, recovery: V.keyToWords(K), invite: inviteFrom(id, token, K) };
  }
  const inviteFrom = (id, token, K) => 'T-' + id + '-' + token + '-' + V.norm(V.keyToWords(K));
  async function invite() { const id = SID(), K = schoolKey(); const p = await st.get('schools/' + id + '/private/invite'); return p ? inviteFrom(id, p.token, K) : null; }
  async function newInvite() { const id = SID(); const token = newCode(10); await st.set('schools/' + id + '/private/invite', { token }); return inviteFrom(id, token, schoolKey()); }
  function parseInvite(code) { const m = /^T-?(S[A-Z0-9]{7})-?([A-Z0-9]{10})-?([A-Z0-9-]{52,})$/.exec(String(code || '').toUpperCase().replace(/\s+/g, '')); if (!m) return null; return { id: m[1], token: m[2], K: V.wordsToKey(m[3]) }; }
  async function checkKey(id, K) { const s = await st.get('schools/' + id); if (!s) throw new Error('School not found'); const ok = await V.tryDec(K, s.verifier); if (ok !== 'ok') throw new Error('That code does not open this school'); return s; }
  async function joinSchool(code, { name, pass }) {
    const p = parseInvite(code); if (!p || !p.K) throw new Error('That invite code is not complete — copy the whole code'); if (!pass || pass.length < 10) throw new Error('Use a passphrase of at least 10 characters');
    await st.ready(); const s = await checkKey(p.id, p.K), uid = st.uid();
    await st.set('schools/' + p.id + '/teachers/' + uid, { uid, role: 'teacher', joined: Date.now(), token: p.token, nameBox: await V.enc(p.K, name || 'Teacher'), wrap: await V.wrap(pass, p.K) });
    const nm = await V.dec(p.K, s.nameBox); V.ring.putSchool(p.id, { key: p.K, name: nm, role: 'teacher' }); V.ring.setCurrent(p.id); return { id: p.id, name: nm };
  }
  // schools this signed-in teacher belongs to (for unlocking on a new device)
  async function memberships() { await st.ready(); const uid = st.uid(); return (await st.group('teachers', { uid })).map(t => ({ id: t.path.split('/')[1], role: t.role, unlocked: !!schoolKey(t.path.split('/')[1]) })); }
  async function unlockSchool(id, pass) { await st.ready(); const t = await st.get('schools/' + id + '/teachers/' + st.uid()); if (!t) throw new Error('You are not a teacher of that school yet');
    const K = await V.unwrap(pass, t.wrap); if (!K) throw new Error('Wrong passphrase'); const s = await checkKey(id, K); const nm = await V.dec(K, s.nameBox);
    V.ring.putSchool(id, { key: K, name: nm, role: t.role }); V.ring.setCurrent(id); return { id, name: nm }; }
  async function recoverSchool(id, words, newPass) { const K = V.wordsToKey(words); if (!K) throw new Error('Recovery key is incomplete'); const s = await checkKey(id, K); await st.ready(); const uid = st.uid();
    const t = await st.get('schools/' + id + '/teachers/' + uid); if (newPass) await st.set('schools/' + id + '/teachers/' + uid, { ...(t || { uid, role: s.adminUid === uid ? 'admin' : 'teacher', joined: Date.now(), nameBox: await V.enc(K, 'Teacher') }), wrap: await V.wrap(newPass, K) });
    const nm = await V.dec(K, s.nameBox); V.ring.putSchool(id, { key: K, name: nm, role: (t && t.role) || 'teacher' }); V.ring.setCurrent(id); return { id, name: nm }; }
  const mySchools = () => Object.entries(V.ring.get().schools).map(([id, s]) => ({ id, name: s.name, role: s.role }));
  const school = () => { const id = SID(); const s = id && V.ring.school(id); return s ? { id, name: s.name, role: s.role } : null; };
  async function teachers() { const K = schoolKey(); return Promise.all((await st.list('schools/' + SID() + '/teachers')).map(async t => ({ uid: t.uid, role: t.role, joined: t.joined, name: (await V.tryDec(K, t.nameBox)) || '—' }))); }

  /* ---------------- classes ---------------- */
  async function createClass(name, opts = {}) { const id = SID(), Ks = schoolKey(); if (!Ks) throw new Error('Unlock your school first'); await st.ready();
    let code; do { code = newCode(6); } while (await st.get('classes/' + code)); const secret = newCode(12), Kc = await V.classKey(code, secret);
    await st.set('classes/' + code, { code, school: id, teacherUid: opts.teacherUid || st.uid(), created: opts.created || Date.now(), secretBox: await V.enc(Ks, { secret }), nameBox: await V.enc(Kc, name), teacherBox: opts.teacherName ? await V.enc(Ks, opts.teacherName) : null, verifier: await V.enc(Kc, 'ok') });
    ckCache[code] = Kc; return { code, name, joinCode: code + '-' + V.group(secret), created: Date.now() }; }
  async function openClass(doc) { const Ks = schoolKey(doc.school), Kc = await classKey(doc.code, doc); const s = Ks ? await V.tryDec(Ks, doc.secretBox) : null;
    return { code: doc.code, school: doc.school, teacherUid: doc.teacherUid, created: doc.created, name: await V.dec(Kc, doc.nameBox), teacher: Ks && doc.teacherBox ? await V.tryDec(Ks, doc.teacherBox) : null, joinCode: s ? doc.code + '-' + V.group(s.secret) : null }; }
  async function myClasses(all) { const s = school(); if (!s) return []; await st.ready(); const where = { school: s.id }; if (!all && s.role !== 'admin') where.teacherUid = st.uid();
    return (await Promise.all((await st.list('classes', where)).map(d => openClass(d).catch(() => null)))).filter(Boolean).sort((a, b) => b.created - a.created); }
  async function getClass(code) { const d = await st.get('classes/' + V.norm(code)); if (!d) return null; try { return await openClass(d); } catch (e) { return null; } }
  async function deleteClass(code) { for (const sub of ['members', 'assignments', 'work', 'grades']) for (const x of await st.list('classes/' + code + '/' + sub)) await st.del('classes/' + code + '/' + sub + '/' + x.id); await st.del('classes/' + code); }
  // student: join with the full join code (class code + secret)
  async function join(joinCode, stu) { const n = V.norm(joinCode); if (n.length < 18) throw new Error('Type the whole join code'); const code = n.slice(0, 6), secret = n.slice(6, 18);
    await st.ready(); const doc = await st.get('classes/' + code); if (!doc) throw new Error('Class not found'); const Kc = await V.classKey(code, secret);
    if (await V.tryDec(Kc, doc.verifier) !== 'ok') throw new Error('That join code is not right'); V.ring.putClass(code, { key: Kc }); ckCache[code] = Kc;
    await addMember(code, stu); return { code, name: await V.dec(Kc, doc.nameBox) }; }
  async function addMember(code, stu) { const Kc = await classKey(code); const old = await st.get('classes/' + code + '/members/' + stu.sid);
    await st.set('classes/' + code + '/members/' + stu.sid, { sid: stu.sid, uid: stu.uid || st.uid(), joined: (old && old.joined) || stu.joined || Date.now(), nickBox: await V.enc(Kc, stu.nick) }); }
  async function members(code) { const Kc = await classKey(code); return Promise.all((await st.list('classes/' + code + '/members')).map(async m => ({ sid: m.sid, joined: m.joined, nick: (await V.tryDec(Kc, m.nickBox)) || '?' }))); }
  const hasClassKey = code => !!(V.ring.cls(code) || ckCache[V.norm(code)]);

  /* ---------------- assignments, work, grades ---------------- */
  async function saveAssignment(code, a) { const Kc = await classKey(code); a.id = a.id || newId('a'); a.created = a.created || Date.now(); await st.set('classes/' + code + '/assignments/' + a.id, { id: a.id, created: a.created, box: await V.enc(Kc, a) }); return a; }
  async function assignments(code) { const Kc = await classKey(code); return (await Promise.all((await st.list('classes/' + code + '/assignments')).map(x => V.tryDec(Kc, x.box)))).filter(Boolean).sort((a, b) => b.created - a.created); }
  const deleteAssignment = (code, id) => st.del('classes/' + code + '/assignments/' + id);
  async function saveWork(code, w) { const Kc = await classKey(code); await st.set('classes/' + code + '/work/' + w.aid + '_' + w.sid, { aid: w.aid, sid: w.sid, uid: st.uid(), updated: Date.now(), box: await V.enc(Kc, w) }); }
  async function getWork(code, aid, sid) { const Kc = await classKey(code); const x = await st.get('classes/' + code + '/work/' + aid + '_' + sid); return x ? V.tryDec(Kc, x.box) : null; }
  async function allWork(code, aid) { const Kc = await classKey(code); return (await Promise.all((await st.list('classes/' + code + '/work', aid ? { aid } : null)).map(x => V.tryDec(Kc, x.box)))).filter(Boolean); }
  async function saveGrade(code, wid, idx, g) { const Kc = await classKey(code); const w = await st.get('classes/' + code + '/work/' + wid); await st.set('classes/' + code + '/grades/' + wid, { uid: w ? w.uid : '', items: { [idx]: await V.enc(Kc, g) } }, true); }
  async function openGrade(Kc, g) { if (!g) return null; const items = {}; for (const [i, b] of Object.entries(g.items || {})) items[i] = await V.tryDec(Kc, b); return { uid: g.uid, items }; }
  async function grades(code, wid) { const Kc = await classKey(code); return openGrade(Kc, await st.get('classes/' + code + '/grades/' + wid)); }
  async function allGrades(code) { const Kc = await classKey(code); const o = {}; for (const g of await st.list('classes/' + code + '/grades')) o[g.id] = await openGrade(Kc, g); return o; }

  /* ---------------- school question bank (visible only to this school's teachers) ---------------- */
  async function bank() { const K = schoolKey(); if (!K) return []; return (await Promise.all((await st.list('schools/' + SID() + '/bank')).map(x => V.tryDec(K, x.box)))).filter(Boolean).sort((a, b) => (b.updated || 0) - (a.updated || 0)); }
  async function saveBank(q) { const K = schoolKey(); if (!K) throw new Error('Unlock your school first'); q.id = q.id && !q.id.startsWith('t-') && !q.id.startsWith('qb-') ? q.id : newId('q'); q.updated = Date.now();
    await st.set('schools/' + SID() + '/bank/' + q.id, { id: q.id, updated: q.updated, by: st.uid(), box: await V.enc(K, q) }); return q; }
  const deleteBank = id => st.del('schools/' + SID() + '/bank/' + id);


  /* ---------------- privacy test: try to open every stored record with ONLY this school's keys ---------------- */
  async function privacyProbe() { if (st.mode !== 'local') return null; const S = st._raw(), me = SID(), Ks = schoolKey(); if (!Ks) return null;
    const keys = [Ks]; for (const d of await st.list('classes', { school: me })) { try { keys.push(await classKey(d.code, d)); } catch (e) {} }
    const boxesOf = (o, out = []) => { if (!o || typeof o !== 'object') return out; if ('ct' in o && 'iv' in o) { out.push(o); return out; } for (const [k, v] of Object.entries(o)) if (k !== 'wrap') boxesOf(v, out); return out; };
    const res = {};
    for (const [p, d] of Object.entries(S.docs)) { const seg = p.split('/'); let sch = null;
      if (seg[0] === 'schools') sch = seg[1]; else if (seg[0] === 'classes') { const c = S.docs['classes/' + seg[1]]; sch = c && c.school; } if (!sch) continue;
      const r = res[sch] = res[sch] || { school: sch, own: sch === me, total: 0, readable: 0, sample: null };
      for (const b of boxesOf(d)) { r.total++; let ok = false; for (const k of keys) { if (await V.tryDec(k, b) !== null) { ok = true; break; } } if (ok) r.readable++; else if (!r.sample) r.sample = b.ct.slice(0, 40) + '…'; } }
    return Object.values(res).sort((a, b) => (b.own - a.own) || a.school.localeCompare(b.school)); }

  return {
    get mode() { return st.mode; }, ready: st.ready, uid: () => st.uid(),
    teacher: () => st.teacher(), teacherSignIn: pin => st.signIn(pin), teacherSignOut: () => st.signOut(), hasPin: () => st.hasPin(),
    createSchool, joinSchool, unlockSchool, recoverSchool, memberships, mySchools, school, setSchool: id => V.ring.setCurrent(id), lockSchool: id => V.ring.dropSchool(id || SID()), invite, newInvite, teachers,
    createClass, myClasses, getClass, deleteClass, join, addMember, members, hasClassKey,
    saveAssignment, assignments, deleteAssignment, saveWork, getWork, allWork, saveGrade, grades, allGrades,
    bank, saveBank, deleteBank, privacyProbe, _store: st
  };
})();
