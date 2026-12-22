import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Platina Detonada — Guia de Platina Pokémon',
    short_name: 'Platina Detonada',
    description:
      'Guia definitivo para platinar Pokémon FireRed, LeafGreen, HeartGold e SoulSilver com detonado passo a passo, radar de capturas e RetroAchievements.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#F7F7F8',
    theme_color: '#dc2626',
    orientation: 'any',
    categories: ['games', 'utilities'],
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
