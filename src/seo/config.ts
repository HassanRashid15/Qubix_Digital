export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  locale?: string;
  siteName?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  twitterSite?: string;
  twitterCreator?: string;
}

export const defaultSEOConfig: SEOConfig = {
  title: 'Orbix - Web Development & Design Agency | Custom Software Solutions',
  description: 'Orbix is a premier web development and design agency. We build custom web applications, e-commerce platforms, and enterprise software solutions. Expert React, Next.js, and full-stack development services.',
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
  ],
  author: 'Orbix',
  image: '/og-image.jpg',
  url: 'https://orbix.dev',
  type: 'website',
  locale: 'en_US',
  siteName: 'Orbix',
  twitterCard: 'summary_large_image',
  twitterSite: '@Orbix',
  twitterCreator: '@Orbix'
};

export const pageSEOConfigs: Record<string, Partial<SEOConfig>> = {
  home: {
    title: 'Orbix - Web Development & Design Agency',
    description: 'Professional web application development company specializing in modern, scalable, and user-friendly digital solutions.'
  },
  about: {
    title: 'About Us - Orbix',
    description: 'Learn about our team of expert developers and our mission to create exceptional web applications.'
  },
  services: {
    title: 'Our Services - Orbix',
    description: 'Discover our comprehensive web development services including frontend, backend, and full-stack solutions.'
  },
  portfolio: {
    title: 'Portfolio - Orbix',
    description: 'Explore our portfolio of successful web application projects and client success stories.'
  },
  contact: {
    title: 'Contact Us - Orbix',
    description: 'Get in touch with our team to discuss your web application development needs.'
  }
};
