'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';

interface FAQCategory {
  category: string;
  faqs: { q: string; a: string }[];
}

const faqData: FAQCategory[] = [
  {
    category: 'General',
    faqs: [
      {
        q: 'What services does Orbix offer?',
        a: 'We offer a comprehensive range of digital services including web development, design services, AI development, AI integration, branding, and consulting. Our team specializes in creating custom solutions tailored to your specific business needs.',
      },
      {
        q: 'How long has Orbix been in business?',
        a: 'Orbix has been serving clients since 2020, building a reputation for delivering high-quality digital solutions and maintaining long-term partnerships with our clients.',
      },
      {
        q: 'Where is Orbix located?',
        a: 'We are a remote-first company with team members across the globe. Our headquarters is in San Francisco, CA, but we work with clients worldwide.',
      },
      {
        q: 'What industries do you work with?',
        a: 'We work with clients across various industries including technology, e-commerce, healthcare, finance, education, and more. Our diverse experience allows us to bring fresh perspectives to every project.',
      },
    ],
  },
  {
    category: 'Services & Pricing',
    faqs: [
      {
        q: 'How do you price your services?',
        a: 'Our pricing is based on project scope, complexity, and timeline. We offer three main packages: Starter ($5,000+), Professional ($15,000+), and Enterprise (custom). Each package includes specific deliverables, and we provide detailed quotes after initial consultations.',
      },
      {
        q: 'Do you offer payment plans?',
        a: 'Yes, we offer flexible payment plans for projects over $10,000. Typically, we require a 50% deposit upfront, with the remaining balance split into monthly payments throughout the project duration.',
      },
      {
        q: 'What is included in your maintenance packages?',
        a: 'Our maintenance packages include ongoing support, bug fixes, security updates, performance monitoring, and minor content updates. We offer different tiers based on your needs and budget.',
      },
      {
        q: 'Can I upgrade my package later?',
        a: 'Absolutely. You can start with a smaller package and upgrade as your needs grow. We\'ll credit what you\'ve already paid toward the upgraded package.',
      },
    ],
  },
  {
    category: 'Process & Timeline',
    faqs: [
      {
        q: 'What is your typical project timeline?',
        a: 'Project timelines vary based on complexity. Starter projects typically take 4-6 weeks, Professional projects 8-12 weeks, and Enterprise projects vary based on scope. We provide detailed timelines during the planning phase.',
      },
      {
        q: 'What is your development process?',
        a: 'We follow an agile development process with regular check-ins and iterations. Our process includes: discovery, planning, design, development, testing, and deployment. We keep you informed at every stage.',
      },
      {
        q: 'How do you handle project communication?',
        a: 'We use a combination of tools including Slack for daily communication, project management tools for tracking progress, and regular video calls for reviews and planning. You\'ll have a dedicated project manager as your primary point of contact.',
      },
      {
        q: 'What happens if I need changes during development?',
        a: 'We understand that requirements can evolve. We have a structured change request process to accommodate changes while keeping the project on track. Minor adjustments are included, while significant changes may affect timeline and budget.',
      },
    ],
  },
  {
    category: 'Technical',
    faqs: [
      {
        q: 'What technologies do you use?',
        a: 'We primarily work with React, Next.js, TypeScript, Node.js, and PostgreSQL. For AI projects, we use Python, PyTorch, TensorFlow, and various LLM APIs. We adapt our tech stack based on your specific requirements and existing infrastructure.',
      },
      {
        q: 'Do you work with existing codebases?',
        a: 'Yes, we regularly work with existing codebases. We can audit your current code, identify technical debt, and propose improvements or new features while maintaining what already works.',
      },
      {
        q: 'Do you provide hosting and deployment?',
        a: 'Yes, we can handle hosting and deployment using platforms like Vercel, AWS, or Google Cloud based on your needs. We also provide ongoing maintenance and monitoring.',
      },
      {
        q: 'How do you ensure security?',
        a: 'Security is built into our development process from day one. We follow OWASP standards, implement proper authentication and authorization, use secure coding practices, and conduct regular security audits.',
      },
    ],
  },
  {
    category: 'Support & Maintenance',
    faqs: [
      {
        q: 'What kind of support do you provide after launch?',
        a: 'All our packages include a specified support period. We offer ongoing maintenance packages that include bug fixes, security updates, performance monitoring, and priority support for critical issues.',
      },
      {
        q: 'How do you handle bugs and issues?',
        a: 'We have a structured bug tracking and resolution process. Critical issues are addressed within 24 hours, while minor issues are typically resolved within 48-72 hours depending on severity.',
      },
      {
        q: 'Do you provide training for our team?',
        a: 'Yes, we can provide training sessions for your team on how to use and manage your new website or application. This includes content management, basic troubleshooting, and best practices.',
      },
      {
        q: 'What happens if you go out of business?',
        a: 'We provide all source code, documentation, and access to your project assets. You maintain full ownership of everything we build for you, ensuring you can continue operations regardless of our business status.',
      },
    ],
  },
];

const FAQ = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('General');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = faqData.map(category => ({
    ...category,
    faqs: category.faqs.filter(
      faq =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.faqs.length > 0);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="blur-in" className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10">
              Find answers to common questions about our services, process, and support.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-wrap gap-2 justify-center">
              {faqData.map((category) => (
                <button
                  key={category.category}
                  onClick={() => setSelectedCategory(category.category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === category.category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="max-w-3xl mx-auto">
              {filteredCategories.map((category) => (
                <div key={category.category} className="mb-12">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                    {category.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.category}-${index}`}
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
              ))}

              {filteredCategories.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No FAQs found matching your search. Try a different query or browse all categories.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="scale-in" className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Still have questions?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gradient-primary shadow-glow hover:scale-105 transition-transform">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
