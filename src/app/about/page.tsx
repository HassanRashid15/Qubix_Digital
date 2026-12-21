import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Orbix - Digital Services & AI Products',
  description:
    "Learn about Orbix's journey as a digital services and AI products agency. Our mission to deliver exceptional digital experiences and build innovative AI products that transform businesses.",
  keywords: [
    'about Orbix',
    'digital services agency',
    'AI product company',
    'software company mission',
    'tech company values',
    'development team',
    'agency philosophy',
    'company culture',
    'our story',
    'meet the team',
    'AI innovation',
    'digital transformation'
  ].join(','),
  openGraph: {
    title: 'About Us - Orbix | Digital Services & AI Products',
    description: "Learn about Orbix's journey as a digital services and AI products agency. Our mission to deliver exceptional digital experiences and build innovative AI products.",
    url: 'https://orbix.dev/about',
    type: 'website',
  },
};

export { default } from '@/views/About';
