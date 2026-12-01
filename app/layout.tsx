import type { Metadata, Viewport } from 'next';
import { Bangers, Nunito } from 'next/font/google';
import { ButtonClickSound } from '@/components/ButtonClickSound';
import { CrazyGamesSDK } from '@/components/CrazyGamesSDK';
import './globals.css';

const comic = Bangers({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-comic',
  display: 'swap',
});

const body = Nunito({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Stroop Challenge - Cognitive Training',
  description:
    'Test your brain with the Stroop effect. Click the color of the text, not the word.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#48dbfb',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${comic.variable} ${body.variable}`}>
      <body className="antialiased">
        <CrazyGamesSDK />
        <ButtonClickSound />
        {children}
      </body>
    </html>
  );
}
