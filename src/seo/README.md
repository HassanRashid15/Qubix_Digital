# SEO Module

This module provides comprehensive SEO management for the Web App Architects website.

## Structure

```
src/seo/
├── config.ts      # SEO configuration and default metadata
├── utils.ts       # Utility functions for SEO management
├── hooks.ts       # React hooks for SEO integration
├── index.ts       # Main exports
├── components/
│   └── SEOHead.tsx # React component for SEO management
└── README.md      # This file
```

## Usage

### Using the useSEO Hook

```tsx
import { useSEO } from '@/seo';

function MyComponent() {
  useSEO({
    title: 'Custom Page Title',
    description: 'Custom page description',
    keywords: ['custom', 'keywords']
  });

  return <div>My content</div>;
}
```

### Using the SEOHead Component

```tsx
import { SEOHead } from '@/seo/components/SEOHead';

function MyPage() {
  const seoConfig = {
    title: 'About Us',
    description: 'Learn about our company'
  };

  return (
    <>
      <SEOHead config={seoConfig} />
      <div>Page content</div>
    </>
  );
}
```

### Using Predefined Page Configs

```tsx
import { usePageSEO } from '@/seo';

function AboutPage() {
  usePageSEO('about');
  
  return <div>About content</div>;
}
```

## Features

- Dynamic meta tag management
- Open Graph and Twitter Card support
- Structured data (JSON-LD) generation
- Canonical URL management
- Page-specific SEO configurations
- Automatic URL detection
- Favicon and app icon support

## Configuration

The default SEO configuration is defined in `config.ts`. You can modify it to match your brand and requirements.

## Notes

- The CSS import order issue has been fixed by moving @import statements before @tailwind directives
- All SEO tags are dynamically updated when the configuration changes
- Structured data is automatically injected and updated
- The module is fully TypeScript compatible
