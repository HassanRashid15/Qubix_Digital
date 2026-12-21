

import Link from 'next/link';
import { Code2, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { AnimatedSection } from '@/hooks/useScrollAnimation';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigation = {
    company: [
      { name: 'About', href: '/about' },
      { name: 'Team', href: '/team' },
      { name: 'Careers', href: '/careers' },
      { name: 'Blog', href: '/blog' },
    ],
    services: [
      { name: 'Web Development', href: '/services#web' },
      { name: 'UI/UX Design', href: '/services#design' },
      { name: 'Branding', href: '/services#branding' },
      { name: 'Consulting', href: '/services#consulting' },
    ],
    resources: [
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Contact', href: '/contact' },
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/orbix' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/orbix' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/orbix' },
  ];

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-6">
        <AnimatedSection animation="fade-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Code2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-display font-semibold text-xl text-foreground">
                  Orbix
                </span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
                We craft exceptional digital experiences through innovative web development
                and stunning design. Let's build something amazing together.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-default group">
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>hello@orbix.com {/* TODO: Update with actual email */}</span>
                </div>
                <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-default group">
                  <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>+1 (555) 123-4567 {/* TODO: Update with actual phone number */}</span>
                </div>
                <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-default group">
                  <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>San Francisco, CA {/* TODO: Update with actual location */}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {navigation.company.map((item, index) => (
                  <li key={item.name} style={{ animationDelay: `${index * 50}ms` }}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-3">
                {navigation.services.map((item, index) => (
                  <li key={item.name} style={{ animationDelay: `${index * 50}ms` }}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-3">
                {navigation.resources.map((item, index) => (
                  <li key={item.name} style={{ animationDelay: `${index * 50}ms` }}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Orbix. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300"
                aria-label={item.name}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <item.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
