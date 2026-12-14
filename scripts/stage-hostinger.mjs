// Only reached after release:hostinger completes the audit, build and public checks.
import { cpSync, existsSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const src = resolve('dist'), dest = resolve('hostinger-upload');
if (!existsSync(resolve(src, 'index.html'))) throw new Error('Production build missing');
if (!existsSync(resolve(src, '.htaccess'))) throw new Error('Security headers missing');
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log('Hostinger static upload ready: hostinger-upload/ (upload its contents, including .htaccess).');
