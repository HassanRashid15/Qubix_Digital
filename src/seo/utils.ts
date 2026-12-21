import { SEOConfig, defaultSEOConfig } from './config';

export const generateSEOMetadata = (config: Partial<SEOConfig> = {}): SEOConfig => {
  const mergedConfig = { ...defaultSEOConfig, ...config };
  
  if (typeof window !== 'undefined') {
    mergedConfig.url = window.location.href;
  }
  
  return mergedConfig;
};

export const updateDocumentMeta = (config: Partial<SEOConfig> = {}) => {
  const seoConfig = generateSEOMetadata(config);
  
  document.title = seoConfig.title;
  
  updateMetaTag('description', seoConfig.description);
  updateMetaTag('keywords', seoConfig.keywords?.join(', '));
  updateMetaTag('author', seoConfig.author);
  
  updateMetaProperty('og:title', seoConfig.title);
  updateMetaProperty('og:description', seoConfig.description);
  updateMetaProperty('og:type', seoConfig.type);
  updateMetaProperty('og:image', seoConfig.image);
  updateMetaProperty('og:url', seoConfig.url);
  updateMetaProperty('og:site_name', seoConfig.siteName);
  updateMetaProperty('og:locale', seoConfig.locale);
  
  updateMetaName('twitter:card', seoConfig.twitterCard);
  updateMetaName('twitter:site', seoConfig.twitterSite);
  updateMetaName('twitter:creator', seoConfig.twitterCreator);
  updateMetaName('twitter:title', seoConfig.title);
  updateMetaName('twitter:description', seoConfig.description);
  updateMetaName('twitter:image', seoConfig.image);
  
  updateCanonicalLink(seoConfig.url);
};

const updateMetaTag = (name: string, content?: string) => {
  if (!content) return;
  
  let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateMetaProperty = (property: string, content?: string) => {
  if (!content) return;
  
  let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateMetaName = (name: string, content?: string) => {
  if (!content) return;
  
  let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateCanonicalLink = (href?: string) => {
  if (!href) return;
  
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
};

export const generateStructuredData = (config: Partial<SEOConfig> = {}) => {
  const seoConfig = generateSEOMetadata(config);
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seoConfig.siteName || seoConfig.title,
    description: seoConfig.description,
    url: seoConfig.url,
    logo: seoConfig.image,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service'
    }
  };
};

export const injectStructuredData = (data: object) => {
  const existingScript = document.querySelector('script[type="application/ld+json"]');
  if (existingScript) {
    existingScript.remove();
  }
  
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data, null, 2);
  document.head.appendChild(script);
};
