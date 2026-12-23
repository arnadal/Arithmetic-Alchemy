import './globals.css';
import '@/lib/animations/animations.css';
import { Suspense } from 'react';
import Music from '@/components/Music';

export const metadata = {
  title: 'Arithmetic Alchemy',
  description: 'Brew potions, master multiplication. A pixel-art multiplication tables game.',
  manifest: '/site.webmanifest',
  icons: { icon: '/favicon.svg', apple: '/icon-192.png' }
};

export const viewport = { themeColor: '#3b2414' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<Suspense><Music /></Suspense></body>
    </html>
  );
}
