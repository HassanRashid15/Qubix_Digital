interface StructuredDataProps {
  data: Record<string, unknown>;
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

// Organization structured data
export function OrganizationStructuredData() {
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Orbix',
    url: 'https://orbix.dev',
    logo: 'https://orbix.dev/logo.png',
    description: 'Orbix is a premier web development and design agency. We build custom web applications, e-commerce platforms, and enterprise software solutions.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'customer service',
      email: 'hello@orbix.dev',
      availableLanguage: 'English',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    sameAs: [
      'https://linkedin.com/company/orbix',
      'https://twitter.com/orbix',
      'https://github.com/orbix',
    ],
  };

  return <StructuredData data={organizationData} />;
}

// Website structured data
export function WebsiteStructuredData() {
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Orbix',
    url: 'https://orbix.dev',
    description: 'Orbix is a premier web development and design agency. We build custom web applications, e-commerce platforms, and enterprise software solutions.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://orbix.dev/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return <StructuredData data={websiteData} />;
}

// Breadcrumb structured data
interface BreadcrumbItem {
  name: string;
  item: string;
}

export function BreadcrumbStructuredData(items: BreadcrumbItem[]) {
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  return <StructuredData data={breadcrumbData} />;
}

// Article structured data for blog posts
interface ArticleStructuredDataProps {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
}

export function ArticleStructuredData({
  title,
  description,
  author,
  datePublished,
  dateModified,
  image,
  url,
}: ArticleStructuredDataProps) {
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: {
      '@type': 'Person',
      name: author,
    },
    datePublished,
    dateModified: dateModified || datePublished,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    ...(image && {
      image: {
        '@type': 'ImageObject',
        url: image,
      },
    }),
  };

  return <StructuredData data={articleData} />;
}

// Service structured data
interface ServiceStructuredDataProps {
  name: string;
  description: string;
  provider: string;
  areaServed?: string;
}

export function ServiceStructuredData({
  name,
  description,
  provider,
  areaServed,
}: ServiceStructuredDataProps) {
  const serviceData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: provider,
    },
    ...(areaServed && {
      areaServed: {
        '@type': 'Country',
        name: areaServed,
      },
    }),
  };

  return <StructuredData data={serviceData} />;
}

// Product/Project structured data
interface ProjectStructuredDataProps {
  name: string;
  description: string;
  image?: string;
  url: string;
  client?: string;
}

export function ProjectStructuredData({
  name,
  description,
  image,
  url,
  client,
}: ProjectStructuredDataProps) {
  const projectData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name,
    description,
    ...(image && { image }),
    url,
    ...(client && {
      creator: {
        '@type': 'Organization',
        name: client,
      },
    }),
  };

  return <StructuredData data={projectData} />;
}
