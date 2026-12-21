import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Orbix - Get in Touch',
  description:
    'Ready to start your project? Get in touch with the Orbix team today. Expert web development, custom software, and digital transformation services.',
  keywords: [
    'contact web development agency',
    'hire web developers',
    'software development quote',
    'web development consultation',
    'custom software inquiry',
    'project inquiry',
    'get a quote',
    'contact software company',
    'development services contact',
    'digital transformation consultation'
  ].join(', '),
  openGraph: {
    title: 'Contact Us - Orbix | Get in Touch',
    description: 'Ready to start your project? Get in touch with the Orbix team today.',
    url: 'https://orbix.dev/contact',
    type: 'website',
  },
};

export { default } from '@/views/Contact';
