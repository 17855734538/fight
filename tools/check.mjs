import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const files = ['cr7.js','wenlei.js','tiance.js','mythic.js','data.js','beauties.js','gl3d.js','engine.js','src/core/plugin-bus.js','src/features/select-tools.js','src/input/gamepad.js','src/main.js','tools/build.mjs','tools/build-engine.mjs','tools/serve.mjs','tools/check.mjs'].filter(f=>fs.existsSync(f));
let bad = 0;
for (const f of files) { const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' }); if (r.status !== 0) { bad++; console.error('SYNTAX FAIL', f, r.stderr); } }
if (bad) process.exit(1);
console.log(`syntax ok: ${files.length} files`);
