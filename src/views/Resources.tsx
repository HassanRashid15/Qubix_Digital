'use client';

import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import { Download, FileText, Video, BookOpen, ExternalLink, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface Resource {
  id: number;
  title: string;
  description: string;
  type: 'guide' | 'template' | 'video' | 'ebook';
  icon: any;
  size?: string;
  format?: string;
  url: string;
}

const resources: Resource[] = [
  {
    id: 1,
    title: 'Web Development Best Practices Guide',
    description: 'A comprehensive guide covering modern web development practices, performance optimization, and security standards.',
    type: 'guide',
    icon: FileText,
    size: '2.5 MB',
    format: 'PDF',
    url: '#',
  },
  {
    id: 2,
    title: 'React Component Starter Kit',
    description: 'Production-ready React component templates with TypeScript, testing, and documentation included.',
    type: 'template',
    icon: Download,
    size: '1.2 MB',
    format: 'ZIP',
    url: '#',
  },
  {
    id: 3,
    title: 'AI Integration Tutorial Series',
    description: 'Step-by-step video tutorials on integrating AI features into web applications using modern APIs.',
    type: 'video',
    icon: Video,
    size: '45 min',
    format: 'Video',
    url: '#',
  },
  {
    id: 4,
    title: 'The Future of Digital Agencies E-Book',
    description: 'An in-depth look at how digital agencies are evolving with AI, automation, and new technologies.',
    type: 'ebook',
    icon: BookOpen,
    size: '8.1 MB',
    format: 'EPUB',
    url: '#',
  },
  {
    id: 5,
    title: 'Design System Template',
    description: 'Complete design system template with components, tokens, and documentation for Figma.',
    type: 'template',
    icon: Download,
    size: '5.3 MB',
    format: 'Figma',
    url: '#',
  },
  {
    id: 6,
    title: 'Performance Optimization Checklist',
    description: 'A practical checklist for optimizing web application performance and Core Web Vitals.',
    type: 'guide',
    icon: FileText,
    size: '0.8 MB',
    format: 'PDF',
    url: '#',
  },
];

const typeIcons = {
  guide: FileText,
  template: Download,
  video: Video,
  ebook: BookOpen,
};

const typeColors = {
  guide: 'from-orange-500 to-red-500',
  template: 'from-orange-500 to-red-500',
  video: 'from-orange-500 to-red-600',
  ebook: 'from-emerald-500 to-teal-600',
};

const Resources = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus('loading');
    setNewsletterMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        setNewsletterStatus('success');
        setNewsletterMessage('Successfully subscribed! Check your inbox for confirmation.');
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
        setNewsletterMessage(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      setNewsletterStatus('error');
      setNewsletterMessage('An error occurred. Please try again.');
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Resources & Downloads
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10">
              Free guides, templates, and tools to help you build better digital products
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {resources.map((resource, index) => (
                <AnimatedSection
                  key={resource.id}
                  animation="scale-in"
                  delay={index * 80}
                  className="p-6 bg-card border border-border rounded-xl hover:border-primary/30 hover-lift transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${typeColors[resource.type]} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <resource.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-secondary rounded-full mb-2 capitalize">
                        {resource.type}
                      </span>
                      <h3 className="font-display font-semibold text-foreground mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {resource.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{resource.size}</span>
                      <span>•</span>
                      <span>{resource.format}</span>
                    </div>
                    <Button asChild variant="ghost" size="sm" className="p-0 h-auto">
                      <a href={resource.url} className="flex items-center gap-2 text-primary hover:text-primary/80">
                        Download
                        <Download className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="scale-in" className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Get More Resources
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Subscribe to our newsletter to receive exclusive resources, tips, and updates directly in your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                disabled={newsletterStatus === 'loading'}
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50"
              />
              <Button 
                type="submit"
                disabled={newsletterStatus === 'loading'}
                className="gradient-primary shadow-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {newsletterStatus === 'loading' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  'Subscribe'
                )}
              </Button>
            </form>
            {newsletterStatus === 'success' && (
              <div className="mt-4 flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                <CheckCircle2 className="w-5 h-5" />
                <span>{newsletterMessage}</span>
              </div>
            )}
            {newsletterStatus === 'error' && (
              <div className="mt-4 flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
                <AlertCircle className="w-5 h-5" />
                <span>{newsletterMessage}</span>
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up" className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Need Custom Solutions?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our team can help you build tailored solutions for your specific needs. Let's discuss your project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">View Our Services</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
