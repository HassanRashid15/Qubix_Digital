import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers | Orbix - Join Our Development Team',
  description:
    'Join the Orbix team. We are always looking for talented developers, designers, and engineers. Build amazing web applications and grow your career.',
  keywords: [
    'web development jobs',
    'software developer careers',
    'React developer jobs',
    'Next.js developer positions',
    'full-stack developer careers',
    'UI/UX designer jobs',
    'tech company careers',
    'software engineering jobs',
    'web development agency hiring',
    'developer positions',
    'programming jobs',
    'tech careers',
    'join our team',
    'work at Orbix'
  ].join(', '),
  openGraph: {
    title: 'Careers - Orbix | Join Our Team',
    description: 'Join the Orbix team. We are always looking for talented developers and designers.',
    url: 'https://orbix.dev/careers',
    type: 'website',
  },
};

export { default } from '@/views/Careers';
