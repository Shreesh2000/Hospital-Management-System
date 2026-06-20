import type { Metadata } from 'next';
import { Nunito_Sans, Noto_Sans_Devanagari, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import PublicHeader from '@/components/public-header';
import PublicFooter from '@/components/public-footer';

const nunito = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '600', '700', '800'],
  display: 'swap',
});

const nunitoDisplay = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '600', '700', '800'],
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto',
  weight: ['400', '500'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MedFlow Clinic — Public Portal',
  description: 'Your family health, our priority.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${nunitoDisplay.variable} ${notoDevanagari.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-canvas text-ink antialiased min-h-screen flex flex-col">
        <PublicHeader />
        <main className="flex-1">
          {children}
        </main>
        <PublicFooter />
      </body>
    </html>
  );
}
