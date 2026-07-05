import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/app-shell';
import { brand } from '@/lib/site-data';
import { AuthProvider } from '@/components/auth-context';

const bodyFont = Manrope({ subsets: ['latin'], variable: '--font-body' });
const displayFont = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | Agency-only marketplace`,
    template: `%s | ${brand.name}`,
  },
  description: brand.tagline,
  metadataBase: new URL('https://agencyhub.example'),
  openGraph: {
    title: brand.name,
    description: brand.tagline,
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className="scroll-smooth">
      <body className={`${bodyFont.variable} ${displayFont.variable} min-h-screen bg-background font-sans text-foreground antialiased`}>
        <div className="relative isolate overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(circle_at_top,_rgba(22,180,142,0.18),_transparent_50%),linear-gradient(180deg,rgba(7,17,30,0.02),transparent)] dark:bg-[radial-gradient(circle_at_top,_rgba(22,180,142,0.16),_transparent_46%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
          <AuthProvider>
            <AppShell>{children}</AppShell>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
