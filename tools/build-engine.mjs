// P0 architecture: engine.js is assembled verbatim from domain fragments in src/engine.
// The fragments share one strict IIFE scope (lossless split for compatibility).
import fs from 'node:fs';
import crypto from 'node:crypto';
const dir = 'src/engine';
const manifest = JSON.parse(fs.readFileSync(dir + '/manifest.json', 'utf8'));
const parts = manifest.parts.map(n => fs.readFileSync(dir + '/' + n, 'utf8'));
const assembled = parts.join('');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const check = process.argv.includes('--check');
if (sha(assembled) !== manifest.sha256) { console.error('engine source manifest hash mismatch'); process.exit(1); }
if (check) {
  const current = fs.existsSync('engine.js') ? fs.readFileSync('engine.js', 'utf8') : '';
  if (current !== assembled) { console.error('engine.js is out of sync with src/engine. Run npm run build:engine'); process.exit(1); }
  console.log('engine.js matches ' + parts.length + ' source fragments');
} else {
  fs.writeFileSync('engine.js', assembled);
  console.log('assembled engine.js from ' + parts.length + ' fragments (' + assembled.length + ' chars)');
}
