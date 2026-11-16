/**
 * Run firebase deploy (Next .bin shim is applied via postinstall).
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const deployArgs = args.length ? args : ['deploy', '--only', 'hosting'];

const env = {
  ...process.env,
  // Webpack server bundles can exceed the default 10s discovery window on Windows.
  FUNCTIONS_DISCOVERY_TIMEOUT: process.env.FUNCTIONS_DISCOVERY_TIMEOUT || '60',
};

const result = spawnSync('firebase', deployArgs, {
  cwd: root,
  env,
  stdio: 'inherit',
  shell: true,
});

process.exit(result.status === null ? 1 : result.status);
