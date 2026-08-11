import type { Metadata } from 'next';
import './globals.css';
import { siteData } from '@/config/siteData';
import { StructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL(siteData.seo.siteUrl),
  title: siteData.seo.title,
  description: siteData.seo.description,
  keywords: siteData.seo.keywords,
  authors: [{ name: siteData.founder.name }],
  creator: siteData.founder.name,
  publisher: siteData.institute.name,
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteData.seo.siteUrl,
    title: siteData.seo.title,
    description: siteData.seo.description,
    siteName: siteData.institute.name,
    images: [
      {
        url: siteData.seo.ogImage,
        width: 1200,
        height: 630,
        alt: siteData.institute.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteData.seo.title,
    description: siteData.seo.description,
    images: [siteData.seo.ogImage],
  },
  alternates: {
    canonical: siteData.seo.siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <StructuredData />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-maroon-800 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
