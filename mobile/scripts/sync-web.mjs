// Copies the website (../website) into www/ for the app, leaving out server-only and documentation files.
import { cpSync, rmSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
const SRC = process.env.WEB_SRC || (existsSync('../website') ? '../website' : '../arcade'), DST = 'www';
const SKIP = new Set(['sw.js', 'player.html', 'firestore.rules', 'firestore-rules.txt']);
const SKIP_EXT = new Set(['.md', '.py', '.zip']);
rmSync(DST, { recursive: true, force: true }); mkdirSync(DST, { recursive: true });
let n = 0;
for (const f of readdirSync(SRC)) {
  if (SKIP.has(f) || SKIP_EXT.has(extname(f)) || f.startsWith('.')) continue;
  cpSync(join(SRC, f), join(DST, f), { recursive: true }); n++;
}
console.log(`www/ ready: ${n} files and folders copied from ${SRC}`);
