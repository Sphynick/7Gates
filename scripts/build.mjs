import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

for (const file of ['server.js', 'site/firebase-config.js', 'site/firebase-client.js']) {
  execFileSync(process.execPath, ['--check', path.join(rootDir, file)], { stdio: 'inherit' });
}

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

cpSync(path.join(rootDir, 'site'), distDir, { recursive: true });
cpSync(path.join(rootDir, 'admin'), path.join(distDir, 'admin'), { recursive: true });
cpSync(path.join(rootDir, 'public', 'assets'), path.join(distDir, 'assets'), { recursive: true });
cpSync(path.join(rootDir, 'firebase-applet-config.json'), path.join(distDir, 'firebase-applet-config.json'));

console.log('Built static output to dist/');
