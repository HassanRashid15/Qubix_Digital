import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home | Orbix - Digital Services & AI Products Agency',
  description:
    'Orbix delivers expert digital services and builds cutting-edge AI products. From web development and design to custom AI solutions — we transform businesses with innovation.',
  keywords: [
    'digital services agency',
    'AI product development',
    'web development',
    'custom software development',
    'React development',
    'Next.js development',
    'full-stack development',
    'UI/UX design',
    'AI solutions',
    'LLM applications',
    'AI automation',
    'machine learning products',
    'digital transformation',
    'software consulting',
    'cloud solutions',
    'API development',
    'frontend development',
    'backend development'
  ].join(','),
  openGraph: {
    title: 'Orbix - Digital Services & AI Products Agency',
    description: 'Expert digital services and cutting-edge AI products that transform your business. From web development to custom AI solutions — we build innovation.',
    url: 'https://orbix.dev',
    type: 'website',
  },
};

export { default } from '@/views/Index';
