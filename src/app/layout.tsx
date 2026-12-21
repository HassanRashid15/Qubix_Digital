import type { Metadata } from 'next';
import '../styles/globals.css';
import { AppProviders } from '@/providers';
import { OrganizationStructuredData, WebsiteStructuredData } from '@/components/StructuredData';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: {
    default: 'Orbix - Web Development & Design Agency | Custom Software Solutions',
    template: '%s | Orbix'
  },
  description:
    'Orbix is a premier web development and design agency. We build custom web applications, e-commerce platforms, and enterprise software solutions. Expert React, Next.js, and full-stack development services.',
  keywords: [
    'web development agency',
    'custom software development',
    'React development',
    'Next.js development',
    'full-stack development',
    'UI/UX design',
    'e-commerce development',
    'enterprise software',
    'web application development',
    'digital transformation',
    'software consulting',
    'mobile app development',
    'cloud solutions',
    'API development',
    'frontend development',
    'backend development'
  ].join(', '),
  authors: [{ name: 'Orbix' }],
  creator: 'Orbix',
  publisher: 'Orbix',
  metadataBase: new URL('https://orbix.dev'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://orbix.dev',
    siteName: 'Orbix',
    title: 'Orbix - Web Development & Design Agency',
    description: 'Transform your ideas into stunning web applications. Premier web development and design agency delivering exceptional digital experiences.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Orbix - Web Development Agency'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orbix - Web Development & Design Agency',
    description: 'Transform your ideas into stunning web applications. Premier web development and design agency.',
    site: '@Orbix',
    creator: '@Orbix',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: '' // Add your Google Search Console verification code here
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <OrganizationStructuredData />
        <WebsiteStructuredData />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        <AppProviders>{children}</AppProviders>
        <Analytics />
      </body>
    </html>
  );
}
