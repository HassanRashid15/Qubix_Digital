export const APP_CONFIG = {
  name: 'Orbix',
  description: 'Digital Services & AI Products Agency',
  url: 'https://orbix.dev',
  version: '1.0.0',
} as const;

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  PORTFOLIO: '/portfolio',
  PROJECT_DETAIL: '/portfolio/:id',
  TEAM: '/team',
  TEAM_MEMBER: '/team/:id',
  BLOG: '/blog',
  BLOG_POST: '/blog/:slug',
  CONTACT: '/contact',
  CAREERS: '/careers',
  NOT_FOUND: '*',
} as const;

export const SOCIAL_LINKS = {
  TWITTER: 'https://twitter.com/orbix',
  LINKEDIN: 'https://linkedin.com/company/orbix',
  GITHUB: 'https://github.com/orbix',
} as const;

export const CONTACT_INFO = {
  EMAIL: 'info@orbix.dev',
  PHONE: '+1 (555) 123-4567',
  ADDRESS: '123 Tech Street, Silicon Valley, CA 94000',
} as const;

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px',
} as const;
