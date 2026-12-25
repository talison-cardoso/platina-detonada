import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const standaloneDir = path.join(root, '.next', 'standalone');

if (!fs.existsSync(standaloneDir)) {
  console.log('[postbuild] .next/standalone not found; skipping asset copy.');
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
    console.warn(`[postbuild] Source missing, skipped: ${label}`);
    continue;
  }
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`[postbuild] Copied ${label} -> ${path.relative(root, dest)}`);
}
