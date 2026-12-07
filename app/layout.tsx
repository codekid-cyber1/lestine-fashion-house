import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LESTINE FASHION HOUSE | Luxury Menswear & Timepieces — GRA, Benin City',
  description:
    "Sharp men's luxury wear, designer timepieces, and handcrafted leather accessories from our GRA, Benin City showroom with express local dispatch and worldwide delivery.",
  openGraph: {
    title: 'LESTINE FASHION HOUSE | Luxury Menswear & Timepieces',
    description:
      'Curated menswear, designer watches, and travel bags from 75 Adesuwa Rd, GRA, Benin City.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LESTINE FASHION HOUSE | Luxury Menswear & Timepieces',
    description:
      'Curated menswear, designer watches, and travel bags from 75 Adesuwa Rd, GRA, Benin City.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0A0A0A] text-[#F5F3EF] font-sans antialiased selection:bg-[#C9A227] selection:text-[#0A0A0A]"
      >
        {children}
      </body>
    </html>
  );
}
