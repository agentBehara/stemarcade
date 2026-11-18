/* School Vault — end-to-end encryption for school data (Web Crypto, no libraries).
   Keys never leave the school's own devices. The server (and the app owner) only ever stores ciphertext.

   School key  K_s : random AES-256 key made when a school is created.
                     • shown ONCE to the school admin as a "recovery key"
                     • wrapped (PBKDF2 → AES-GCM) with the admin's passphrase and with each teacher's passphrase
   Class key   K_c : derived from the class secret printed in the student join code (PBKDF2, salt = class code).
                     The secret itself is stored encrypted with K_s, so every teacher of the school can open the class.
   Encrypted:  school name, teacher names, class names, student nicknames, assignments, question banks,
               student work (answers, thinking, timings), grades and comments.
   Plain:      random ids, class codes, timestamps, sign-in uids — needed for routing and access rules. */
window.Vault = (() => {
  const C = crypto.subtle, te = new TextEncoder(), td = new TextDecoder();
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';               // no 0/O/1/I — easy to type
  const b64 = u8 => btoa(String.fromCharCode(...new Uint8Array(u8))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64 = s => { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  const rand = n => crypto.getRandomValues(new Uint8Array(n));
  const code = (n) => Array.from(rand(n), b => ALPHA[b & 31]).join('');
  const norm = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const keys = new Map();
  const imp = async k => { if (keys.has(k)) return keys.get(k); const key = await C.importKey('raw', unb64(k), 'AES-GCM', false, ['encrypt', 'decrypt']); keys.set(k, key); return key; };

  const newKey = () => b64(rand(32));
  async function enc(k, obj) { const iv = rand(12); const ct = await C.encrypt({ name: 'AES-GCM', iv }, await imp(k), te.encode(JSON.stringify(obj))); return { v: 1, iv: b64(iv), ct: b64(ct) }; }
  async function dec(k, box) { if (!box || !box.ct) return null; const pt = await C.decrypt({ name: 'AES-GCM', iv: unb64(box.iv) }, await imp(k), unb64(box.ct)); return JSON.parse(td.decode(pt)); }
  async function tryDec(k, box) { try { return await dec(k, box); } catch (e) { return null; } }
  const ITER = 310000;
  async function stretch(secret, salt) { const base = await C.importKey('raw', te.encode(secret), 'PBKDF2', false, ['deriveBits']);
    return b64(await C.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode(salt), iterations: ITER }, base, 256)); }
  // wrap a key with a passphrase (stored on the server; useless without the passphrase)
  async function wrap(pass, k) { const salt = b64(rand(16)); return { salt, box: await enc(await stretch(pass, salt), { k }) }; }
  async function unwrap(pass, w) { if (!w) return null; const r = await tryDec(await stretch(pass, w.salt), w.box); return r ? r.k : null; }
  // class key from the secret in the join code
  const classKey = (codeStr, secret) => stretch(norm(secret), 'pa-class|' + norm(codeStr));
  // human-readable groups:  ABCD-EFGH-…
  const group = s => norm(s).match(/.{1,4}/g).join('-');
  // recovery key = the school key written in letters (base32 of 32 bytes → 52 chars)
  function keyToWords(k) { const u = unb64(k); let bits = '', out = ''; u.forEach(b => bits += b.toString(2).padStart(8, '0')); for (let i = 0; i < bits.length; i += 5) out += ALPHA[parseInt(bits.slice(i, i + 5).padEnd(5, '0'), 2)]; return group(out); }
  function wordsToKey(w) { const s = norm(w); let bits = ''; for (const c of s) { const i = ALPHA.indexOf(c); if (i < 0) return null; bits += i.toString(2).padStart(5, '0'); }
    const bytes = []; for (let i = 0; i + 8 <= bits.length && bytes.length < 32; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2)); return bytes.length === 32 ? b64(new Uint8Array(bytes)) : null; }

  /* ---- keyring on THIS device (what lets this device read its school / classes) ---- */
  const KR = 'pa_keyring';
  const load = () => { try { return JSON.parse(localStorage.getItem(KR)) || {}; } catch (e) { return {}; } };
  const save = r => { try { localStorage.setItem(KR, JSON.stringify(r)); } catch (e) {} };
  const ring = {
    get: () => { const r = load(); r.schools = r.schools || {}; r.classes = r.classes || {}; return r; },
    school: id => ring.get().schools[id] || null,
    putSchool: (id, v) => { const r = ring.get(); r.schools[id] = { ...(r.schools[id] || {}), ...v }; if (!r.current) r.current = id; save(r); },
    dropSchool: id => { const r = ring.get(); delete r.schools[id]; if (r.current === id) r.current = Object.keys(r.schools)[0] || null; save(r); },
    current: () => ring.get().current || null,
    setCurrent: id => { const r = ring.get(); r.current = id; save(r); },
    cls: c => ring.get().classes[norm(c)] || null,
    putClass: (c, v) => { const r = ring.get(); r.classes[norm(c)] = { ...(r.classes[norm(c)] || {}), ...v }; save(r); },
    dropClass: c => { const r = ring.get(); delete r.classes[norm(c)]; save(r); },
  };
  return { newKey, enc, dec, tryDec, wrap, unwrap, classKey, code, norm, group, keyToWords, wordsToKey, ring, ALPHA };
})();
