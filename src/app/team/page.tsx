import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Team | Orbix - Meet Our Expert Developers',
  description:
    'Meet the talented team behind Orbix. Passionate developers and designers dedicated to excellence in web development, custom software, and digital solutions.',
  keywords: [
    'web development team',
    'meet our developers',
    'software company team',
    'expert developers',
    'development agency staff',
    'tech team',
    'software engineers',
    'web designers',
    'full-stack developers',
    'React developers',
    'Next.js developers',
    'UI/UX designers',
    'our experts'
  ].join(', '),
  openGraph: {
    title: 'Our Team - Orbix | Meet the Experts',
    description: 'Meet the talented team behind Orbix. Passionate developers and designers dedicated to excellence.',
    url: 'https://orbix.dev/team',
    type: 'website',
  },
};

export { default } from '@/views/Team';
