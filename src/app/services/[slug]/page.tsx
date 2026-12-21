import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetail from '@/views/ServiceDetail';

const SERVICES = {
  'web-development': {
    title: 'Web Development Services | Orbix - Custom Websites & Apps',
    description: 'Expert web development services. We build custom websites, e-commerce platforms, and web applications using React, Next.js, and modern technologies.',
    keywords: [
      'web development services',
      'custom website development',
      'React development',
      'Next.js development',
      'e-commerce development',
      'web application development',
      'full-stack development',
      'API development',
      'custom software development',
      'enterprise web solutions'
    ].join(', '),
  },
  'design-services': {
    title: 'Design Services | Orbix - UI/UX Design & Branding',
    description: 'Professional UI/UX design services. We create beautiful, user-centered interfaces, design systems, prototypes, and complete brand identities.',
    keywords: [
      'UI/UX design services',
      'user interface design',
      'user experience design',
      'design systems',
      'prototyping services',
      'brand identity design',
      'Figma design',
      'web design services',
      'product design',
      'visual design'
    ].join(', '),
  },
  'ai-development': {
    title: 'AI Development Services | Orbix - LLM & ML Solutions',
    description: 'AI development services. We build custom LLM applications, AI automation, machine learning models, and AI-powered analytics for real business value.',
    keywords: [
      'AI development services',
      'LLM development',
      'custom AI solutions',
      'machine learning development',
      'AI chatbots',
      'AI automation',
      'ML models',
      'artificial intelligence consulting',
      'GPT development',
      'AI integration'
    ].join(', '),
  },
  'ai-integration': {
    title: 'AI Integration Services | Orbix - Embed AI Into Your Product',
    description: 'AI integration services. Seamlessly embed AI capabilities into your existing product. Chat, search, automation, and workflows in weeks, not months.',
    keywords: [
      'AI integration services',
      'embed AI in product',
      'AI API integration',
      'LLM integration',
      'AI workflow automation',
      'semantic search',
      'AI copilot integration',
      'RAG implementation',
      'AI webhook integration',
      'enterprise AI integration'
    ].join(', '),
  },
} as const;

type ServiceSlug = keyof typeof SERVICES;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    openGraph: {
      title: service.title,
      description: service.description,
      url: `https://orbix.dev/services/${slug}`,
      type: 'website',
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const validSlugs = Object.keys(SERVICES) as ServiceSlug[];

  if (!validSlugs.includes(slug as ServiceSlug)) {
    notFound();
  }

  return <ServiceDetail slug={slug} />;
}
