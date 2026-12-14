// Fail closed on missing/stale lockfiles, unexpected direct versions or old esbuild.
// npm audit is a separate, online vulnerability check.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const manifest = JSON.parse(fs.readFileSync('package.json', 'utf8'));
if (!fs.existsSync('package-lock.json')) {
  console.error('No lockfile. Run npm install --registry=https://registry.npmjs.org first.');
  process.exit(1);
}
const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8'));
assert.ok(lock.lockfileVersion >= 2 && lock.packages?.[''], 'Expected modern npm lockfile');
for (const group of ['dependencies', 'devDependencies']) {
  for (const [name, expected] of Object.entries(manifest[group] || {})) {
    assert.equal(lock.packages[''][group]?.[name], expected, `Stale lockfile declaration: ${name}`);
    assert.equal(lock.packages[`node_modules/${name}`]?.version, expected, `Unexpected locked version: ${name}`);
    const installed = JSON.parse(fs.readFileSync(path.join('node_modules', name, 'package.json'), 'utf8'));
    assert.equal(installed.version, expected, `Unexpected installed version: ${name}`);
  }
}
const esbuilds = Object.entries(lock.packages).filter(([name]) => /(?:^|\/)node_modules\/esbuild$/.test(name));
for (const [name, entry] of esbuilds) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(entry.version || '');
  assert.ok(match && (Number(match[1]) > 0 || Number(match[2]) > 28 || (Number(match[2]) === 28 && Number(match[3]) >= 1)), `Outdated esbuild: ${name} ${entry.version}`);
}
// Also check the second Hostinger finding, including nested copies when present.
function atLeast(version, minimum) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(version || '');
  if (!m) return false;
  const parts = m.slice(1).map(Number);
  for (let i = 0; i < 3; i++) { if (parts[i] !== minimum[i]) return parts[i] > minimum[i]; }
  return true;
}
for (const [name, entry] of Object.entries(lock.packages)) {
  if (/(?:^|\/)node_modules\/vite$/.test(name)) {
    assert.ok(atLeast(entry.version, [8, 4, 2]), `Old Vite: ${name} ${entry.version}`);
  }
  if (/(?:^|\/)node_modules\/(?:launch-editor|launch-editor-middleware)$/.test(name)) {
    assert.ok(atLeast(entry.version, [2, 14, 2]), `Old launch-editor: ${name} ${entry.version}`);
  }
}
console.log(`Dependency version check passed. ${esbuilds.length ? 'esbuild: '+esbuilds.map(([,e])=>e.version).join(', ') : 'No esbuild package in lockfile.'}`);
