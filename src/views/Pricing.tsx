import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Zap, Shield, Users, HeadphonesIcon } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';

const pricingTiers = [
  {
    name: 'Starter',
    description: 'Perfect for small projects and startups',
    price: '$5,000',
    period: 'starting at',
    features: [
      'Custom website design',
      'Responsive mobile layout',
      'Basic SEO optimization',
      'Contact form integration',
      '1 month support',
      '5 pages included',
    ],
    notIncluded: [
      'E-commerce functionality',
      'Custom integrations',
      'Advanced analytics',
      'Priority support',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses',
    price: '$15,000',
    period: 'starting at',
    features: [
      'Everything in Starter',
      'E-commerce integration',
      'Custom integrations',
      'Advanced SEO & analytics',
      'CMS for content management',
      '3 months support',
      'Up to 15 pages',
      'Performance optimization',
    ],
    notIncluded: [
      'Custom AI features',
      'Dedicated support',
      'SLA guarantee',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large-scale projects and teams',
    price: 'Custom',
    period: 'pricing',
    features: [
      'Everything in Professional',
      'Custom AI/ML features',
      'Dedicated support team',
      'SLA guarantee',
      'Unlimited pages',
      '12 months support',
      'Custom integrations',
      'Advanced security',
      'Performance monitoring',
      'Priority development',
    ],
    notIncluded: [],
    popular: false,
  },
];

const faqs = [
  {
    q: 'What is included in the starting price?',
    a: 'The starting price covers the core deliverables listed for each tier. Additional features, custom integrations, or complex requirements may affect the final price. We provide a detailed quote after our initial consultation.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Yes, we offer flexible payment plans for projects over $10,000. Typically, we require a 50% deposit upfront, with the remaining balance split into monthly payments throughout the project duration.',
  },
  {
    q: 'What happens if I need changes after launch?',
    a: 'Our packages include a specified period of support for bug fixes and minor adjustments. For major changes or new features, we offer ongoing maintenance packages or can quote additional work on a project basis.',
  },
  {
    q: 'Can I upgrade my package later?',
    a: 'Absolutely. You can start with a smaller package and upgrade as your needs grow. We\'ll credit what you\'ve already paid toward the upgraded package.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Starter projects typically take 4-6 weeks, Professional projects 8-12 weeks, and Enterprise projects vary based on complexity. We provide detailed timelines during the planning phase.',
  },
];

const Pricing = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10">
              Choose the package that fits your needs. All packages include our commitment to quality and support.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/contact">
                  Get a Custom Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Schedule a Call</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <AnimatedSection
                key={tier.name}
                animation="scale-in"
                delay={index * 100}
                className={`relative p-8 rounded-2xl border ${
                  tier.popular
                    ? 'border-primary bg-primary/5 shadow-glow'
                    : 'border-border bg-card'
                } hover-lift transition-all duration-300`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                  <p className="text-muted-foreground mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                  {tier.notIncluded.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 opacity-50">
                      <div className="w-5 h-5 flex-shrink-0 mt-0.5 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full border-2 border-muted-foreground" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`w-full ${
                    tier.popular ? 'gradient-primary shadow-glow' : ''
                  }`}
                  variant={tier.popular ? 'default' : 'outline'}
                >
                  <Link href="/contact">
                    {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What You Get
            </h2>
            <p className="text-muted-foreground text-lg">
              Every project includes our core standards and best practices
            </p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Zap,
                title: 'Fast Delivery',
                description: 'Projects delivered on time with clear milestones',
              },
              {
                icon: Shield,
                title: 'Secure & Reliable',
                description: 'Built with security best practices from day one',
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Work with experienced developers and designers',
              },
              {
                icon: HeadphonesIcon,
                title: 'Ongoing Support',
                description: 'We\'re here to help after launch',
              },
            ].map((feature, index) => (
              <AnimatedSection
                key={feature.title}
                animation="fade-up"
                delay={index * 100}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know about our pricing
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors"
                >
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="scale-in" className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Not sure which package is right for you?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Let's discuss your project and we'll recommend the best fit for your needs and budget.
            </p>
            <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
              <Link href="/contact">
                Schedule a Free Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
