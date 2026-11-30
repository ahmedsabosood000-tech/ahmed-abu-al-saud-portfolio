import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { PerformanceProvider } from '@/context/PerformanceContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AHMED ABU AL-SAUD | MULTIDISCIPLINARY DESIGNER',
  description:
    'Portfolio of AHMED ABU AL-SAUD, a Multidisciplinary Designer specializing in Video Editing, Graphic Design, and Visual Storytelling.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-purple-500 selection:text-white">
        <PerformanceProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </PerformanceProvider>
      </body>
    </html>
  );
}
