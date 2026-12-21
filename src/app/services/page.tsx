import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Orbix - Web Development & Design Solutions',
  description:
    'Explore our comprehensive range of web development, UI/UX design, and digital strategy services. Custom software, React, Next.js, e-commerce, and enterprise solutions.',
  keywords: [
    'web development services',
    'custom software development',
    'React development services',
    'Next.js development',
    'UI/UX design services',
    'e-commerce development',
    'enterprise software solutions',
    'full-stack development',
    'API development services',
    'mobile app development',
    'cloud solutions',
    'frontend development',
    'backend development',
    'web application development',
    'digital transformation services'
  ].join(', '),
  openGraph: {
    title: 'Services - Orbix | Web Development & Design',
    description: 'Explore our comprehensive range of web development, UI/UX design, and digital strategy services.',
    url: 'https://orbix.dev/services',
    type: 'website',
  },
};

export { default } from '@/views/Services';
