import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/custom-cursor';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'PixelForge Studio | Web Development Agency — Coimbatore, India',
  description:
    'PixelForge Studio is a full-stack web development agency crafting high-performance, conversion-optimized websites and web applications. React, Next.js, Node.js experts based in Coimbatore.',
  keywords: [
    'web development agency',
    'web design',
    'Next.js development',
    'React development',
    'full-stack development',
    'Coimbatore',
    'India',
    'web app development',
    'e-commerce development',
    'SEO optimization',
  ],
  authors: [{ name: 'PixelForge Studio' }],
  creator: 'PixelForge Studio',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://pixelforgestudio.com',
    siteName: 'PixelForge Studio',
    title: 'PixelForge Studio | We Build Digital Experiences That Defy Gravity',
    description:
      'Full-stack web development agency crafting high-performance, conversion-optimized websites and web apps.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PixelForge Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixelForge Studio | Web Development Agency',
    description:
      'Full-stack web development agency crafting high-performance, conversion-optimized websites and web apps.',
    images: ['/og-image.png'],
    creator: '@pixelforgestudio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${dmSans.variable} font-dm antialiased`}>
        {/* Gradient Mesh Background */}
        <div className="gradient-mesh" aria-hidden="true" />

        {/* Custom Cursor */}
        <CustomCursor />

        {/* Main Content */}
        {children}
      </body>
    </html>
  );
}
