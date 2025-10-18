import type { Metadata } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Balkan Bloom Nursery | Lush Plants Delivered Across the Balkans',
  description:
    'Discover premium Balkan nursery plants with sustainable packaging, fast delivery, and expert care guidance. Shop our curated collection today.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={lato.className}>{children}</body>
    </html>
  );
}
