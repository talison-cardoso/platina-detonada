import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');

const buildResult = spawnSync(process.execPath, [nextBin, 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
  },
});

if (buildResult.status !== 0) {
  process.exit(buildResult.status ?? 1);
}

const standaloneDir = path.join(root, '.next', 'standalone');
if (!fs.existsSync(standaloneDir)) {
  console.log('[build-prod] .next/standalone not found; skipping asset copy.');
  process.exit(0);
}

const copies = [
  {
    label: '.next/static',
    src: path.join(root, '.next', 'static'),
    dest: path.join(standaloneDir, '.next', 'static'),
  },
  {
    label: 'public',
    src: path.join(root, 'public'),
    dest: path.join(standaloneDir, 'public'),
  },
];

for (const { label, src, dest } of copies) {
  if (!fs.existsSync(src)) {
    console.warn(`[build-prod] Source missing, skipped: ${label}`);
    continue;
  }
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`[build-prod] Copied ${label} -> ${path.relative(root, dest)}`);
}
