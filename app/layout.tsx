import type { Metadata, Viewport } from 'next';
import AppShell from '@/components/AppShell';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#dc2626',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Platina Detonada — Guia de Platina Pokémon',
  description:
    'Guia prático para platinar jogos de Pokémon, iniciando por FireRed, com detonado passo a passo, rotas de captura e acompanhamento em tempo real do RetroAchievements.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Platina Detonada',
  },
  icons: {
    icon: [
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Platina Detonada — Guia de Platina Pokémon',
    description:
      'Detonado de Pokémon FireRed para iniciantes, rotas de captura e acompanhamento em tempo real no RetroAchievements.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Platina Detonada — Guia de Platina Pokémon',
    description:
      'Detonado de Pokémon FireRed para iniciantes, rotas de captura e acompanhamento em tempo real no RetroAchievements.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=JetBrains+Mono:wght@400;500;600&family=Pixelify+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="min-h-screen bg-[var(--theme-bg)] text-slate-900 antialiased selection:bg-red-100 selection:text-red-900"
        suppressHydrationWarning
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
