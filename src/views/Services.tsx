import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import LogoLoop from '@/components/reactbits/LogoLoop';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import {
  Code, Palette, Layers, Zap, ArrowRight, CheckCircle2,
  Globe, ShoppingCart, Smartphone, PenTool, Figma,
  Layout as LayoutIcon, Brain, Bot, Cpu, BarChart3,
  Workflow, MessageSquare, GitMerge, Network,
} from 'lucide-react';

const webServices = [
  { icon: Globe, title: 'Custom Websites', description: 'Bespoke websites tailored to your brand and business objectives.' },
  { icon: ShoppingCart, title: 'E-Commerce', description: 'Full-featured online stores with secure payments and inventory management.' },
  { icon: Smartphone, title: 'Web Applications', description: 'Complex web apps with modern frameworks and real-time functionality.' },
  { icon: Layers, title: 'API Development', description: 'Robust backend systems and third-party integrations.' },
];

const designServices = [
  { icon: PenTool, title: 'UI/UX Design', description: 'User-centred interfaces that are both beautiful and intuitive.' },
  { icon: Figma, title: 'Prototyping', description: 'Interactive prototypes to validate ideas before development.' },
  { icon: LayoutIcon, title: 'Design Systems', description: 'Scalable component libraries for consistent brand experiences.' },
  { icon: Palette, title: 'Brand Identity', description: 'Complete visual identity including logos, colours, and guidelines.' },
];

const aiIntegrationServices = [
  { icon: MessageSquare, title: 'AI Chat & Copilots', description: 'Embed smart chat assistants or inline copilots into your existing product UI.' },
  { icon: GitMerge, title: 'Workflow Automation', description: 'Connect AI to your internal workflows, CRMs, and data pipelines.' },
  { icon: Network, title: 'Semantic Search', description: 'Replace keyword search with vector-powered semantic search that understands intent.' },
  { icon: Layers, title: 'API & Webhook AI', description: 'Trigger AI actions from your existing APIs and webhooks with zero frontend changes.' },
];

const aiServices = [
  { icon: Bot, title: 'LLM Applications', description: 'Custom chatbots, copilots, and AI assistants powered by GPT-4, Claude, and Gemini.' },
  { icon: Cpu, title: 'AI Automation', description: 'Intelligent workflows that eliminate repetitive tasks and accelerate operations.' },
  { icon: Brain, title: 'Custom ML Models', description: 'Trained, fine-tuned, and deployed models tailored to your domain and data.' },
  { icon: BarChart3, title: 'AI Analytics', description: 'ML-powered data pipelines that turn raw data into actionable business intelligence.' },
];

const processSteps = [
  { step: '01', title: 'Discovery', description: 'We dive deep into your goals, audience, and requirements to understand the full scope.' },
  { step: '02', title: 'Strategy', description: 'We create a comprehensive plan with timelines, milestones, and deliverables.' },
  { step: '03', title: 'Design', description: 'Our designers craft stunning visuals and intuitive user experiences.' },
  { step: '04', title: 'Development', description: 'Our developers bring designs to life with clean, maintainable code.' },
  { step: '05', title: 'Launch', description: 'We thoroughly test and deploy your project with ongoing support.' },
];

const techLogos = [
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React', title: 'React' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', alt: 'Next.js', title: 'Next.js' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'TypeScript', title: 'TypeScript' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js', title: 'Node.js' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL', title: 'PostgreSQL' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg', alt: 'Supabase', title: 'Supabase' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg', alt: 'Vercel', title: 'Vercel' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', alt: 'Tailwind CSS', title: 'Tailwind CSS' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma', title: 'Figma' },
  { src: 'https://cdn.simpleicons.org/framer/0055FF', alt: 'Framer', title: 'Framer' },
  { src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg', alt: 'ChatGPT', title: 'ChatGPT / OpenAI' },
  { src: 'https://cdn.simpleicons.org/anthropic/191919', alt: 'Anthropic', title: 'Anthropic' },
  { src: 'https://cdn.simpleicons.org/deepseek/4D6BFE', alt: 'DeepSeek', title: 'DeepSeek' },
  { src: 'https://cdn.simpleicons.org/cursor', alt: 'Cursor', title: 'Cursor' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python', title: 'Python' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', alt: 'PyTorch', title: 'PyTorch' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', alt: 'AWS', title: 'AWS' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', alt: 'Docker', title: 'Docker' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB', title: 'MongoDB' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', alt: 'Redis', title: 'Redis' },
];

const ServiceCard = ({ service, href }: { service: { icon: any; title: string; description: string }; href: string }) => (
  <Link href={href} className="block h-full">
    <div className="p-6 bg-card border border-border rounded-xl hover-lift group transition-all duration-300 hover:border-primary/30 h-full cursor-pointer">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <service.icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground">{service.description}</p>
      <span className="inline-flex items-center gap-1 text-xs text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more <ArrowRight className="w-3 h-3" />
      </span>
    </div>
  </Link>
);

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Expert digital services and cutting-edge AI products that transform your business and drive innovation
            </p>
          </div>
        </div>
      </section>

      {/* Web Development */}
      <section id="web" className="py-20 lg:py-28 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection animation="slide-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Code className="w-4 h-4" />
                <span>Web Development</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Build Powerful Web Experiences
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From simple landing pages to complex enterprise applications, we leverage cutting-edge
                technologies to build fast, scalable, and secure web solutions that drive results.
              </p>
              <ul className="space-y-3 mb-8">
                {['Performance optimised', 'SEO-friendly architecture', 'Mobile-first approach', 'Secure & scalable'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/services/web-development">
                  Explore Web Development
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-6">
              {webServices.map((service, index) => (
                <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                  <ServiceCard service={service} href="/services/web-development" />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Services */}
      <section id="design" className="py-20 lg:py-28 gradient-subtle scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-6">
              {designServices.map((service, index) => (
                <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                  <ServiceCard service={service} href="/services/design-services" />
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection animation="slide-left" className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Palette className="w-4 h-4" />
                <span>Design Services</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Design That Captivates & Converts
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Great design is more than aesthetics — it's about creating meaningful connections with
                your users. We blend creativity with strategy to deliver designs that engage and convert.
              </p>
              <ul className="space-y-3 mb-8">
                {['User research & testing', 'Accessibility-first design', 'Consistent brand experience', 'Data-driven decisions'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/services/design-services">
                  Explore Design Services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* AI Development */}
      <section id="ai" className="py-20 lg:py-28 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection animation="slide-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Brain className="w-4 h-4" />
                <span>AI Development</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Build AI Products That Scale
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We don't just integrate AI — we build full-fledged AI products. From custom LLM applications
                to intelligent automation platforms, we ship production-ready AI solutions that solve real business problems.
              </p>
              <ul className="space-y-3 mb-8">
                {['Production-ready reliability', 'Privacy & security first', 'Model evaluation & monitoring', 'Scalable ML infrastructure'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/services/ai-development">
                  Explore AI Development
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-6">
              {aiServices.map((service, index) => (
                <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                  <ServiceCard service={service} href="/services/ai-development" />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Integration */}
      <section id="ai-integration" className="py-20 lg:py-28 gradient-subtle scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-6">
              {aiIntegrationServices.map((service, index) => (
                <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                  <ServiceCard service={service} href="/services/ai-integration" />
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection animation="slide-left" className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Workflow className="w-4 h-4" />
                <span>AI Integration</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Seamlessly Embed AI Into Your Existing Product
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                You don't need to rebuild your product to use AI. We plug powerful AI capabilities —
                chat, search, automation — directly into your existing stack in weeks, not months.
              </p>
              <ul className="space-y-3 mb-8">
                {['No stack rewrites needed', 'Ships in 2–6 weeks', 'Any model, any API', 'Full observability'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/services/ai-integration">
                  Explore AI Integration
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              <span>Our Process</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">How We Work</h2>
            <p className="text-muted-foreground text-lg">A proven methodology that ensures successful project delivery</p>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.step} animation="fade-up" delay={index * 100}>
                <div className="flex gap-6 mb-8 last:mb-0 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold shadow-glow group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-4 group-hover:bg-primary/30 transition-colors" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack — reactbits LogoLoop + shadcn tooltips */}
      <section className="py-20 lg:py-28 overflow-x-clip">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Technologies We Use</h2>
            <p className="text-muted-foreground text-lg">Modern tools and frameworks for building exceptional products</p>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="fade-up" delay={200} className="py-4">
          <LogoLoop
            logos={techLogos}
            speed={55}
            direction="left"
            logoHeight={48}
            gap={48}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="hsl(var(--background))"
            ariaLabel="Technologies we use"
          />
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="scale-in" className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">Ready to Build Something Amazing?</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Whether you need expert services or a custom AI product, let's discuss how we can help you achieve your goals.
            </p>
            <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
              <Link href="/contact">
                Contact Us Today
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
