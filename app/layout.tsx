import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Montserrat, Open_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';

const montserrat = Montserrat({ subsets: ['latin'], display: 'swap', variable: '--font-montserrat' });
const openSans = Open_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-opensans' });

const description = `Ihr zuverlässiger Reinigungsservice in Kulmbach, Bayreuth und Umgebung. Unterhaltsreinigung, Büroreinigung, Fassadenreinigung und Grundreinigung mit über ${site.yearsOfExperience} Jahren Erfahrung.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Professionelle Reinigung in Kulmbach & Umgebung`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: {
    title: `${site.name} | Professionelle Reinigung in Kulmbach`,
    description,
    siteName: site.name,
    locale: 'de_DE',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Zwei Reinigungskräfte bei der Arbeit in einer hellen Wohnung',
      },
    ],
  },
  other: {
    'geo.region': 'DE-BY',
    'geo.placename': site.address.city,
    'geo.position': `${site.address.latitude};${site.address.longitude}`,
  },
};

export const viewport: Viewport = { themeColor: '#091c44' };

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="de" className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-navy"
        >
          Zum Inhalt springen
        </a>
        <JsonLd />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
