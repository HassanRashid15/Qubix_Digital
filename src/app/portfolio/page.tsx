import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | Orbix - Our Web Development Projects',
  description:
    'Browse our portfolio of successful web development and design projects. See our work in React, Next.js, e-commerce, and enterprise software solutions.',
  keywords: [
    'web development portfolio',
    'software development projects',
    'React portfolio',
    'Next.js projects',
    'e-commerce portfolio',
    'web design portfolio',
    'case studies',
    'client projects',
    'custom software portfolio',
    'digital agency portfolio',
    'web application showcase',
    'development work samples'
  ].join(', '),
  openGraph: {
    title: 'Portfolio - Orbix | Our Work',
    description: 'Browse our portfolio of successful web development and design projects.',
    url: 'https://orbix.dev/portfolio',
    type: 'website',
  },
};

export { default } from '@/views/Portfolio';
