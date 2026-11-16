/**
 * Fails if the production server bundle still contains Turbopack artifacts
 * (breaks firebase-admin / nodemailer on Firebase Hosting).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const serverDir = join(root, '.next', 'server');

function collectJsFiles(dir, files = []) {
  if (!statSync(dir, { throwIfNoEntry: false })) return files;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) collectJsFiles(path, files);
    else if (path.endsWith('.js')) files.push(path);
  }
  return files;
}

const badPatterns = ['firebase-admin-a14', '[turbopack]_runtime', 'nodemailer-9c35'];

let failed = false;
for (const file of collectJsFiles(serverDir)) {
  const content = readFileSync(file, 'utf8');
  for (const pattern of badPatterns) {
    if (content.includes(pattern)) {
      console.error(`Invalid server build: found "${pattern}" in ${file}`);
      failed = true;
    }
  }
}

if (failed) {
  console.error(
    '\nBuild used Turbopack externals. Run: npm run build (uses --webpack and NEXT_DISABLE_TURBOPACK=1).',
  );
  process.exit(1);
}

console.log('Server build OK — no Turbopack hashed server packages detected.');
