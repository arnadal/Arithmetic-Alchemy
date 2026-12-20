import './globals.css';
import '@/lib/animations/animations.css';

export const metadata = {
  title: 'Arithmetic Alchemy',
  description: 'Brew potions, master multiplication. A pixel-art times-tables game.',
  manifest: '/site.webmanifest',
  icons: { icon: '/favicon.svg', apple: '/icon-192.png' }
};

export const viewport = { themeColor: '#2a1b45' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
