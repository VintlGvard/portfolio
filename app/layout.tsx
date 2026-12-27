import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import type { ReactNode } from 'react';
import { LanguageProvider } from '@/lib/i18n';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  weight: ['300', '400', '500', '700'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0f0a',
};

const title = 'Vitaliy Smirnov · Fullstack product engineer · VintlGvard';
const description =
  'I build web apps and developer tools with TypeScript and Go. Try interactive examples from LugoTUI, BreweryX Recipe Generator and Steam PricePerHour.';

export const metadata: Metadata = {
  metadataBase: new URL('https://vintlgvard.com'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://vintlgvard.com',
    siteName: 'VintlGvard',
    locale: 'en_US',
    alternateLocale: ['ru_RU'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  alternates: {
    canonical: '/',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth overflow-x-clip`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Vitaliy Smirnov',
              alternateName: 'VintlGvard',
              url: 'https://vintlgvard.com',
              jobTitle: 'Fullstack product engineer',
              address: { '@type': 'PostalAddress', addressCountry: 'RU' },
              sameAs: [
                'https://github.com/VintlGvard',
                'https://gitlab.com/vintlgvard',
                'https://t.me/VintlGvard',
              ],
            }),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
