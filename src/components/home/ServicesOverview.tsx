import Link from 'next/link';
import { Code, Palette, Brain, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { TiltCard } from '@/components/reactbits/TiltCard';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { BlurText } from '@/components/reactbits/BlurText';

const services = [
  {
    icon: Code,
    title: 'Code Diagnosis',
    description: 'We audit your entire codebase end-to-end — uncovering bugs, performance bottlenecks, security gaps, and architectural weaknesses before they become production incidents.',
    features: ['Full Codebase Audit', 'Bug Root-Cause Analysis', 'Performance Profiling', 'Security Vulnerability Scan'],
    href: '/services/web-development',
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    icon: Palette,
    title: 'Solution Documentation',
    description: 'Every fix we implement comes with thorough, readable documentation. Your team will understand exactly what changed, why it changed, and how to maintain it long-term.',
    features: ['Fix Runbooks & Playbooks', 'API & Component Docs', 'Architecture Decision Records', 'Onboarding Guides'],
    href: '/services/design-services',
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    icon: Brain,
    title: 'AI Code Review',
    description: 'LLM-powered static analysis and intelligent code review that catches issues humans miss — then explains each finding in plain language with a documented remediation path.',
    features: ['AI-Assisted Static Analysis', 'Automated Code Smells', 'Refactor Suggestions', 'Documented Findings Report'],
    href: '/services/ai-development',
    gradient: 'from-emerald-500/20 to-cyan-500/20',
  },
  {
    icon: Workflow,
    title: 'Refactor & Fix',
    description: "We don't just flag problems — we fix them. From legacy rewrites to targeted patches, every change is tested, explained, and handed back with clear documentation.",
    features: ['Tech Debt Elimination', 'Legacy Code Modernisation', 'Test Coverage Uplift', 'Documented Change Log'],
    href: '/services/ai-integration',
    gradient: 'from-violet-500/20 to-purple-500/20',
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-20 lg:py-28 gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-16">
          <BlurText
            text="How We Solve Code Problems"
            className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4"
            as="h2"
          />
          <p className="text-muted-foreground text-lg">
            From diagnosis to documentation — every solution clearly explained and recorded
          </p>
        </ScrollReveal>

        {/* Services Grid — equal-height cards so CTAs share one baseline */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} animation="fade-up" delay={index * 150} className="h-full">
              <TiltCard tiltAmount={8} className="h-full">
                <SpotlightCard
                  className="group bg-card border border-border rounded-2xl p-8 h-full hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                  spotlightColor="rgba(254, 71, 64, 0.08)"
                >
                  {/* Gradient bg blob */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 shadow-glow group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="w-7 h-7 text-primary-foreground" />
                    </div>

                    {/* Content */}
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2.5 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-sm text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Link — pinned to card bottom */}
                    <Link
                      href={service.href}
                      className="inline-flex items-center text-primary font-medium gap-2 hover:gap-3 transition-all mt-auto"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal animation="fade-up" delay={300} className="text-center mt-12">
          <Button asChild variant="outline" size="lg" className="hover:scale-105 transition-transform">
            <Link href="/services">View All Services</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ServicesOverview;
