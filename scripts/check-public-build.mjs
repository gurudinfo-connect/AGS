// Prevent accidentally publishing review-only documents or build/source files.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(e=> e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const privateHashes = new Set(['src/assets/barid-review','src/assets/sendme-docs'].flatMap(walk).map(hash));
const files = walk('dist');
assert.ok(files.includes(path.join('dist','index.html')), 'Missing built index.html');
for (const file of files) {
  const parts = file.split(path.sep);
  assert.ok(!parts.some(p => ['.git','node_modules','src','dist-help-preview'].includes(p) || /^\.env(?:\.|$)/.test(p)), `Private path in output: ${file}`);
  assert.ok(!/\.(?:docx?|map)$/i.test(file) && !/^package(?:-lock)?\.json$/i.test(path.basename(file)), `Unexpected file in output: ${file}`);
  assert.ok(!privateHashes.has(hash(file)), `Private review asset in production: ${file}`);
  if (/\.(?:js|html)$/i.test(file)) {
    const content = fs.readFileSync(file, 'utf8');
    // The ordinary public page may contain review-related UI wording. Check actual draft markers instead.
    assert.ok(!content.includes('LEGAL AND TECHNICAL REVIEW REQUIRED: Bracketed details are unverified.') && !content.includes('Effective date: [TO BE CONFIRMED]'), `Draft content detected: ${file}`);
  }
}
for (const file of ['assets/logos/barid-logo.webp','assets/logos/sendme-logo.webp','assets/barid-user-guide.txt','.htaccess']) assert.ok(fs.existsSync(path.join('dist',file)), `Missing public asset: ${file}`);
const code=files.filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
for (const route of ['/services/barid-help','/services/sendme-help']) assert.ok(code.includes(route), `Missing help center route: ${route}`);
console.log('Public build checks passed (both Help Center routes, expected assets, no review documents or source files).');
