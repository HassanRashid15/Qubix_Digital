import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import {
  Code, Palette, Brain, Globe, ShoppingCart, Smartphone, Layers,
  PenTool, Figma, Layout as LayoutIcon, Bot, Cpu, BarChart3,
  Star, Shield, Zap, Users, Clock, CheckCircle2, ArrowRight, ArrowLeft,
  Workflow, Plug, Network, GitMerge, MessageSquare, LucideIcon,
  TrendingUp, Lightbulb, Target, Award,
} from 'lucide-react';
import { servicesData, TechItem, TechTabs, FAQ } from '@/data/servicesData';

interface ServiceDetailProps {
  slug: string;
}

// Icon mapping for services (icons can't be serialized in data files)
const serviceIcons = {
  'web-development': Code,
  'design-services': Palette,
  'ai-development': Brain,
  'ai-integration': Workflow,
  'branding': TrendingUp,
  'consulting': Lightbulb,
};

const subServiceIcons = {
  'web-development': {
    'Custom Websites': Globe,
    'E-Commerce': ShoppingCart,
    'Web Applications': Smartphone,
    'API Development': Layers,
  },
  'design-services': {
    'UI/UX Design': PenTool,
    'Prototyping': Figma,
    'Design Systems': LayoutIcon,
    'Brand Identity': Palette,
  },
  'ai-development': {
    'LLM Applications': Bot,
    'AI Automation': Cpu,
    'Custom ML Models': Brain,
    'AI Analytics': BarChart3,
  },
  'ai-integration': {
    'AI Chat & Copilots': MessageSquare,
    'Workflow Automation': GitMerge,
    'Semantic Search': Network,
    'API & Webhook AI': Layers,
  },
  'branding': {
    'Brand Strategy': Target,
    'Logo Design': Palette,
    'Visual Identity': Layers,
    'Brand Guidelines': LayoutIcon,
  },
  'consulting': {
    'Digital Strategy': Target,
    'Technical Consulting': Cpu,
    'Product Strategy': Lightbulb,
    'Process Optimization': Zap,
  },
};

const whyChooseUsIcons = {
  'web-development': {
    'Performance Obsessed': Star,
    'Battle-Tested Security': Shield,
    'Modern Architecture': Zap,
    'Ongoing Partnership': Users,
  },
  'design-services': {
    'User-Centred Process': Star,
    'Accessibility First': Shield,
    'Rapid Prototyping': Clock,
    'Scalable Design Systems': Users,
  },
  'ai-development': {
    'Production-Ready AI': Brain,
    'Responsible & Private': Shield,
    'Fast Integration': Zap,
    'Measurable ROI': BarChart3,
  },
  'ai-integration': {
    'Zero Stack Disruption': Plug,
    'Ship in Weeks': Zap,
    'Any API, Any Model': Network,
    'Instrumented from Day One': BarChart3,
  },
  'branding': {
    'Strategic Approach': Target,
    'Memorable Design': Palette,
    'Consistent Execution': Shield,
    'Measurable Impact': BarChart3,
  },
  'consulting': {
    'Deep Expertise': Award,
    'Data-Driven Insights': BarChart3,
    'Practical Solutions': Zap,
    'Long-Term Partnership': Users,
  },
};

// Merge icons from data file with icon mappings
const SERVICES = Object.entries(servicesData).reduce((acc, [slug, service]) => {
  const iconMap = whyChooseUsIcons[slug as keyof typeof whyChooseUsIcons] as Record<string, LucideIcon>;
  const subIconMap = subServiceIcons[slug as keyof typeof subServiceIcons] as Record<string, LucideIcon>;
  
  acc[slug] = {
    ...service,
    Icon: serviceIcons[slug as keyof typeof serviceIcons],
    whyChooseUs: service.whyChooseUs.map(item => ({
      ...item,
      Icon: iconMap?.[item.title] || Star,
    })),
    subServices: service.subServices.map(item => ({
      ...item,
      Icon: subIconMap?.[item.title] || Code,
    })),
  };
  return acc;
}, {} as Record<string, typeof servicesData[string] & { Icon: LucideIcon }>);

type ServiceSlug = keyof typeof SERVICES;

const TechGrid = ({ items }: { items: readonly TechItem[] }) => (
  <div className="flex flex-wrap justify-center gap-6 py-6">
    {items.map((tech) => (
      <div key={tech.alt} className="flex flex-col items-center gap-2.5 group">
        <div
          className="flex items-center justify-center rounded-2xl bg-card border border-border group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300"
          style={{ width: 72, height: 72, padding: 16 }}
        >
          <img src={tech.src} alt={tech.alt} className="w-10 h-10 object-contain" loading="lazy" />
        </div>
        <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors font-medium">
          {tech.alt}
        </span>
      </div>
    ))}
  </div>
);

const ServiceDetail = ({ slug }: ServiceDetailProps) => {
  const service = SERVICES[slug as ServiceSlug];

  if (!service) {
    return (
      <Layout>
        <section className="py-40 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">That service doesn't exist yet.</p>
          <Button asChild>
            <Link href="/services">← Back to Services</Link>
          </Button>
        </section>
      </Layout>
    );
  }

  const { title, tagline, description, gradient, Icon, whyChooseUs, subServices, techTabs, features, faqs } = service;
  const tabKeys = Object.keys(techTabs) as string[];

  return (
    <Layout>
      {/* ── Hero ── */}
      <section className="py-20 lg:py-28 gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b ${gradient} opacity-10 blur-3xl rounded-full`} />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ background: 'hsl(var(--primary)/0.12)', color: 'hsl(var(--primary))' }}>
              <Icon className="w-4 h-4" />
              <span>{title}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
              {tagline}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              {description}
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {features.map((f) => (
                <span key={f} className="inline-flex items-center gap-2 text-sm text-foreground bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  {f}
                </span>
              ))}
            </div>
            <Button asChild className="gradient-primary shadow-glow hover:scale-105 transition-transform">
              <Link href="/contact">
                Start a Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── What We Deliver ── */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">What We Deliver</h2>
            <p className="text-muted-foreground text-lg">Everything you need to launch and scale, under one roof</p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {subServices.map((s, i) => (
              <AnimatedSection key={s.title} animation="scale-in" delay={i * 80}>
                <div className="p-6 bg-card border border-border rounded-xl hover:border-primary/30 hover-lift group transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <s.Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Teams Choose Us</h2>
            <p className="text-muted-foreground text-lg">The reasons our clients come back — and refer their friends</p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {whyChooseUs.map((reason, i) => (
              <AnimatedSection key={reason.title} animation="fade-up" delay={i * 100}>
                <div className="flex gap-5 p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 group h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <reason.Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack Tabs ── */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Tech Stack</h2>
            <p className="text-muted-foreground text-lg">Best-in-class tools selected for reliability, performance, and developer experience</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={150}>
            <div className="max-w-3xl mx-auto">
              <Tabs defaultValue={tabKeys[0]}>
                <TabsList className="w-full mb-2 h-auto p-1 flex flex-wrap gap-1 bg-card border border-border rounded-xl">
                  {tabKeys.map((tab) => (
                    <TabsTrigger key={tab} value={tab} className="flex-1 rounded-lg text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow transition-all">
                      {tab}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {tabKeys.map((tab) => (
                  <TabsContent key={tab} value={tab} className="mt-6 focus-visible:outline-none">
                    <div className="rounded-2xl bg-card border border-border p-6 min-h-[180px] flex items-center justify-center">
                      <TechGrid items={(techTabs as TechTabs)[tab]} />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know before we get started
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="bg-card border border-border rounded-xl px-6 hover:border-primary/30 transition-colors data-[state=open]:border-primary/40"
                  >
                    <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary hover:no-underline py-5 gap-4">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="scale-in" className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to get started?</h2>
            <p className="text-muted-foreground text-lg mb-8">Tell us about your project and we'll get back to you within 24 hours.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/contact">
                  Book a Free Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="hover:scale-105 transition-transform">
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
