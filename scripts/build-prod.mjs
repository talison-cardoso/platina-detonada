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

const standaloneServer = path.join(standaloneDir, 'server.js');
const staticDir = path.join(root, '.next', 'static');
const publicDir = path.join(root, 'public');

const requiredPaths = [
  { label: '.next/standalone', target: standaloneDir },
  { label: '.next/standalone/server.js', target: standaloneServer },
  { label: '.next/static', target: staticDir },
  { label: 'public', target: publicDir },
];

for (const { label, target } of requiredPaths) {
  if (!fs.existsSync(target)) {
    console.error(`[build-prod] Missing required build path: ${label}`);
    process.exit(1);
  }
}

const copies = [
  {
    label: '.next/static',
    src: staticDir,
    dest: path.join(standaloneDir, '.next', 'static'),
  },
  {
    label: 'public',
    src: publicDir,
    dest: path.join(standaloneDir, 'public'),
  },
];

for (const { label, src, dest } of copies) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`[build-prod] Copied ${label} -> ${path.relative(root, dest)}`);
}

