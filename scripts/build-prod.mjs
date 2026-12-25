import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

function resolveNextBin() {
  try {
    return require.resolve('next/dist/bin/next', {
      paths: [root, process.cwd()],
    });
  } catch {
    return null;
  }
}

const standaloneDir = path.join(root, '.next', 'standalone');
if (fs.existsSync(standaloneDir)) {
  fs.rmSync(standaloneDir, { recursive: true, force: true });
}

const nextBin = resolveNextBin();
const nodeCmd = process.versions.bun ? 'node' : process.execPath;
const env = {
  ...process.env,
  NODE_ENV: 'production',
  NEXT_TELEMETRY_DISABLED: '1',
};

const buildResult = nextBin
  ? spawnSync(nodeCmd, [nextBin, 'build'], {
      cwd: root,
      stdio: 'inherit',
      env,
    })
  : spawnSync('next', ['build'], {
      cwd: root,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env,
    });

if (buildResult.error) {
  console.error('[build-prod] Failed to launch Next.js build:', buildResult.error);
  process.exit(1);
}

if (buildResult.status !== 0) {
  process.exit(buildResult.status ?? 1);
}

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

const standaloneServer = path.join(standaloneDir, 'server.js');
if (!fs.existsSync(standaloneServer)) {
  console.error('[build-prod] Missing .next/standalone/server.js after build.');
  process.exit(1);
}
