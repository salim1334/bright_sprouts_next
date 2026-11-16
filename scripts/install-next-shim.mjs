/**
 * Patches node_modules/.bin/next so Firebase's direct `next build` uses --webpack.
 * Firebase CLI ignores npm run build and invokes the .bin/next executable.
 */
import { writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const binDir = join(root, 'node_modules', '.bin');

if (!existsSync(binDir)) {
  console.warn('Skipping Next shim: node_modules/.bin not found (run npm install first).');
  process.exit(0);
}

const unixWrapper = `#!/bin/sh
exec node "$(dirname "$0")/../../scripts/next-shim.cjs" "$@"
`;

const winWrapper = `@ECHO off
node "%~dp0..\\..\\scripts\\next-shim.cjs" %*
`;

writeFileSync(join(binDir, 'next'), unixWrapper, { mode: 0o755 });
writeFileSync(join(binDir, 'next.cmd'), winWrapper);

console.log('Patched node_modules/.bin/next to use webpack for production builds.');
