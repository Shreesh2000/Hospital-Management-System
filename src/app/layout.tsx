import type { Metadata } from 'next';
import { Nunito_Sans, Noto_Sans_Devanagari, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import { AppShell } from '@/components/app-shell';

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
  title: 'HMS — Clinical AI Interface',
  description:
    'Phase 0 prototype: a calm-intelligence clinical interface for hospital outpatient documentation.',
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
      suppressHydrationWarning
    >
      <body className="bg-canvas text-ink antialiased">
        <AppShell>
          {children}
        </AppShell>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
