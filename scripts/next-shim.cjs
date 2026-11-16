/**
 * Wraps the real Next.js CLI. Firebase Hosting runs `next build` directly (not npm run build),
 * which defaults to Turbopack on Next 16 and breaks firebase-admin/nodemailer on Cloud Functions.
 */
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const args = process.argv.slice(2);
const usesExplicitBundler = args.some(
  (arg) => arg === '--webpack' || arg === '--turbopack' || arg === '--turbo',
);

if (args[0] === 'build' && !usesExplicitBundler) {
  args.push('--webpack');
}

const nextBin = path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next');
const result = spawnSync(process.execPath, [nextBin, ...args], {
  stdio: 'inherit',
  env: process.env,
});

process.exit(result.status === null ? 1 : result.status);
