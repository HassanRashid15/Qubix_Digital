import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Orbix - Web Development Insights & Tutorials',
  description:
    'Read the latest articles, insights, and tutorials from the Orbix team. Expert tips on React, Next.js, web development, UI/UX design, and software engineering.',
  keywords: [
    'web development blog',
    'React tutorials',
    'Next.js tutorials',
    'software development insights',
    'web design tips',
    'programming tutorials',
    'frontend development blog',
    'backend development articles',
    'full-stack development guides',
    'UI/UX design tips',
    'coding best practices',
    'tech industry insights',
    'development tutorials'
  ].join(', '),
  openGraph: {
    title: 'Blog - Orbix | Insights & Tutorials',
    description: 'Read the latest articles, insights, and tutorials from the Orbix team.',
    url: 'https://orbix.dev/blog',
    type: 'website',
  },
};

export { default } from '@/views/Blog';
