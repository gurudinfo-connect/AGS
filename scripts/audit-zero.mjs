// Require a successful live registry audit, not just an exit code or a cached report.
import { spawnSync } from 'node:child_process';
const npmCli = process.env.npm_execpath;
if (!npmCli) { console.error('Use npm run security:check.'); process.exit(1); }
const result = spawnSync(process.execPath, [npmCli, 'audit', '--json', '--audit-level=low', '--registry=https://registry.npmjs.org'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
let report;
try { report = JSON.parse(result.stdout || ''); } catch { console.error(result.stderr || result.error || 'npm audit returned no valid report.'); process.exit(1); }
const counts = report.metadata?.vulnerabilities;
if (result.error || result.status !== 0 || report.error || !counts || counts.total !== 0) {
  console.error('Security audit did not establish zero known dependency vulnerabilities.');
  if (counts) console.error(JSON.stringify(counts, null, 2));
  for (const [name, item] of Object.entries(report.vulnerabilities || {})) console.error(`${name}: ${item.severity}; affected: ${item.range}`);
  if (report.error) console.error(report.error.summary || report.error.message || 'Audit API error');
  if (result.stderr) console.error(result.stderr.trim());
  process.exit(1);
}
console.log('npm audit: 0 known dependency vulnerabilities at audit time.');
