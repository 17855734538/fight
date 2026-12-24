import { build, transform } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });

const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sources = [...index.matchAll(/(?:src|href)="([^"#?]+\.(?:js|css))"/g)].map(m => m[1]);
const manifest = { version: '19.0.0', builtAt: new Date().toISOString(), assets: {} };
const replace = new Map();

for (const rel of [...new Set(sources)]) {
  if (/^https?:/.test(rel)) continue;
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) throw new Error('missing asset: ' + rel);
  const raw = fs.readFileSync(abs);
  let out = raw;
  let ext = path.extname(rel);
  if (rel.startsWith('vendor/')) {
    ext = path.extname(rel);
  } else if (ext === '.js') {
    // Classic scripts share top-level globals across files: never wrap them or rename identifiers.
    // ES modules (src/main.js graph) are bundled separately to preserve real imports.
    if (rel.startsWith('src/') && /\bimport\s|\bexport\s/.test(raw.toString('utf8'))) {
      out = Buffer.from((await build({ entryPoints: [abs], bundle: true, format: 'esm', minify: true, write: false, target: 'es2020', legalComments: 'none' })).outputFiles[0].contents);
    } else {
      out = Buffer.from((await transform(raw.toString('utf8'), { loader: 'js', minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false, target: 'es2020', legalComments: 'none' })).code);
    }
  } else if (ext === '.css') {
    out = Buffer.from((await transform(raw.toString('utf8'), { loader: 'css', minify: true, legalComments: 'none' })).code);
  }
  const hash = crypto.createHash('sha256').update(out).digest('hex').slice(0, 10);
  const base = path.basename(rel, ext).replace(/[^a-zA-Z0-9._-]/g, '_');
  const name = `assets/${base}.${hash}${ext}`;
  fs.writeFileSync(path.join(dist, name), out);
  manifest.assets[rel] = { file: name, bytes: out.length, sha256: crypto.createHash('sha256').update(out).digest('hex') };
  replace.set(rel, name);
}
let html = index;
for (const [from, to] of replace) html = html.split(from).join(to);
fs.writeFileSync(path.join(dist, 'index.html'), html);
fs.writeFileSync(path.join(dist, 'build-manifest.json'), JSON.stringify(manifest, null, 2));
for (const dir of ['assets', 'docs', 'vendor']) {
  const p = path.join(root, dir);
  if (!fs.existsSync(p)) continue;
  const copy = (src, rel) => {
    const st = fs.statSync(src);
    if (st.isDirectory()) { for (const f of fs.readdirSync(src)) copy(path.join(src, f), path.join(rel, f)); return; }
    if (rel.endsWith('.blend') || rel.endsWith('.blend1')) return;
    fs.mkdirSync(path.join(dist, rel, '..'), { recursive: true });
    fs.copyFileSync(src, path.join(dist, rel));
    manifest.assets[rel.split(path.sep).join('/')] = { copied: true, bytes: st.size };
  };
  copy(p, dir);
}
console.log('Built', Object.keys(manifest.assets).length, 'assets →', path.relative(root, dist));
