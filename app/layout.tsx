import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { siteConfig } from '@/lib/site-config';
import { LanguageProvider } from '@/context/LanguageProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: `Experience ${siteConfig.tagline.toLowerCase()} at ${siteConfig.name}. Premium grooming services including haircuts, beard trims, and hair coloring in ${siteConfig.address.city}.`,
  keywords: [
    'barbershop',
    'haircut',
    'grooming',
    'beard trim',
    "men's haircut",
    'premium barbershop',
    siteConfig.address.city,
  ],
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
