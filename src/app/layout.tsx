import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';

const jakarta = localFont({
  variable: '--font-jakarta',
  display: 'swap',
  src: [
    { path: '../fonts/PlusJakartaSans-Regular.ttf', weight: '400' },
    { path: '../fonts/PlusJakartaSans-SemiBold.ttf', weight: '600' },
    { path: '../fonts/PlusJakartaSans-ExtraBold.ttf', weight: '800' },
  ],
});

const title = 'Retail Billing: GST billing software for shops';

export const metadata: Metadata = {
  title,
  description: 'GST billing, stock, khata and day reports for Indian retail shops. Bill from a phone or a browser, and keep billing when the internet stops.',
  openGraph: {
    title,
    description: 'Bill from a phone or a browser, and keep billing when the internet stops.',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#5828a3' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
