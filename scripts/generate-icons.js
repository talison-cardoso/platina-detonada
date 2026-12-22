const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
fs.mkdirSync(iconsDir, { recursive: true });

// SVG with Pokéball + Platinum Crown/Star motif
const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ef4444" />
      <stop offset="100%" stop-color="#b91c1c" />
    </linearGradient>
    <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="platGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="50%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.45" />
    </filter>
  </defs>

  <!-- Background rounded squircle / circle -->
  <rect width="512" height="512" rx="112" fill="url(#bgGrad)" />

  <!-- Outer Ring glow -->
  <circle cx="256" cy="256" r="190" fill="none" stroke="url(#platGrad)" stroke-width="4" opacity="0.3" />

  <!-- Main Pokéball Body -->
  <g filter="url(#shadow)">
    <!-- Ball clip path -->
    <clipPath id="ballClip">
      <circle cx="256" cy="256" r="172" />
    </clipPath>

    <g clip-path="url(#ballClip)">
      <!-- Top half: Red -->
      <rect x="84" y="84" width="344" height="172" fill="url(#redGrad)" />
      <!-- Bottom half: White -->
      <rect x="84" y="256" width="344" height="172" fill="url(#whiteGrad)" />
      <!-- Middle divider bar -->
      <rect x="84" y="240" width="344" height="32" fill="#0f172a" />
    </g>

    <!-- Ball Outer Border -->
    <circle cx="256" cy="256" r="172" fill="none" stroke="#0f172a" stroke-width="16" />

    <!-- Center Button Outer Ring -->
    <circle cx="256" cy="256" r="64" fill="#0f172a" />
    <!-- Center Button Platinum Outer -->
    <circle cx="256" cy="256" r="48" fill="url(#platGrad)" />
    <!-- Center Button Core -->
    <circle cx="256" cy="256" r="32" fill="#ffffff" stroke="#94a3b8" stroke-width="4" />

    <!-- Platinum Diamond Star in Center -->
    <path d="M 256 238 L 263 252 L 277 256 L 263 260 L 256 274 L 249 260 L 235 256 L 249 252 Z" fill="#dc2626" />
  </g>
</svg>`;

// Maskable SVG with safe margin (all content within 80% circle)
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="mBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="mRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ef4444" />
      <stop offset="100%" stop-color="#b91c1c" />
    </linearGradient>
    <linearGradient id="mWhiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="mPlatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="50%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
  </defs>

  <!-- Full-bleed background -->
  <rect width="512" height="512" fill="url(#mBgGrad)" />

  <!-- Inner Content scaled into 80% safe zone (center 400x400) -->
  <g transform="translate(56, 56) scale(0.78125)">
    <!-- Ball clip path -->
    <clipPath id="mBallClip">
      <circle cx="256" cy="256" r="172" />
    </clipPath>

    <g clip-path="url(#mBallClip)">
      <rect x="84" y="84" width="344" height="172" fill="url(#mRedGrad)" />
      <rect x="84" y="256" width="344" height="172" fill="url(#mWhiteGrad)" />
      <rect x="84" y="240" width="344" height="32" fill="#0f172a" />
    </g>

    <circle cx="256" cy="256" r="172" fill="none" stroke="#0f172a" stroke-width="16" />
    <circle cx="256" cy="256" r="64" fill="#0f172a" />
    <circle cx="256" cy="256" r="48" fill="url(#mPlatGrad)" />
    <circle cx="256" cy="256" r="32" fill="#ffffff" stroke="#94a3b8" stroke-width="4" />
    <path d="M 256 238 L 263 252 L 277 256 L 263 260 L 256 274 L 249 260 L 235 256 L 249 252 Z" fill="#dc2626" />
  </g>
</svg>`;

async function run() {
  const svgPath = path.join(iconsDir, 'icon.svg');
  fs.writeFileSync(svgPath, svgIcon, 'utf-8');
  console.log('Saved SVG icon:', svgPath);

  // 192x192
  await sharp(Buffer.from(svgIcon))
    .resize(192, 192)
    .png()
    .toFile(path.join(iconsDir, 'icon-192x192.png'));
  console.log('Generated icon-192x192.png');

  // 512x512
  await sharp(Buffer.from(svgIcon))
    .resize(512, 512)
    .png()
    .toFile(path.join(iconsDir, 'icon-512x512.png'));
  console.log('Generated icon-512x512.png');

  // 512x512 Maskable with safe margins
  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(iconsDir, 'icon-maskable-512x512.png'));
  console.log('Generated icon-maskable-512x512.png');

  // 180x180 Apple touch icon
  await sharp(Buffer.from(svgIcon))
    .resize(180, 180)
    .png()
    .toFile(path.join(iconsDir, 'apple-touch-icon.png'));
  console.log('Generated apple-touch-icon.png');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
