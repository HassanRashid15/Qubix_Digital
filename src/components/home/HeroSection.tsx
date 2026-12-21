import Link from 'next/link';

import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LogoLoop from '@/components/reactbits/LogoLoop';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';
import { BlurText } from '@/components/reactbits/BlurText';
import { GlowingBadge } from '@/components/reactbits/GlowingBadge';
import { MagneticButton } from '@/components/reactbits/MagneticButton';
import { RotatingText } from '@/components/reactbits/RotatingText';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { motion } from 'framer-motion';
import HeroVisual from './HeroVisual';

const RAW_LOGOS = [
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', alt: 'Google' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', alt: 'Microsoft Azure' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg', alt: 'Apple' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', alt: 'Amazon AWS' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg', alt: 'Meta' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg', alt: 'Slack' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', alt: 'GitHub' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma' },
];

const itemWidth = `calc(100% / ${RAW_LOGOS.length})`;

const companyLogos = RAW_LOGOS.map((logo) => ({
  title: logo.alt,
  node: (
    <div style={{ width: itemWidth, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors flex items-center justify-center">
        <img
          src={logo.src}
          alt={logo.alt}
          className="w-10 h-10 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
          loading="lazy"
          draggable={false}
        />
      </div>
    </div>
  ),
}));

const HeroSection = () => {
  return (
    <AuroraBackground className="relative pb-0 pt-20 lg:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Top text block ── */}
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <GlowingBadge>
              <Sparkles className="w-4 h-4 animate-bounce-subtle" />
              <span>Digital Services &amp; AI Products Agency</span>
            </GlowingBadge>
          </motion.div>

          {/* Headline — pb keeps gradient/blur descenders from clipping */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-[1.15] mb-6 overflow-visible pb-1">
            <BlurText text="We Build" className="block overflow-visible" delay={200} duration={0.6} as="span" />
            <span className="block mt-2 overflow-visible">
              <RotatingText
                words={['Digital Services', 'AI Products', 'Smart Solutions', 'Custom Software', 'Innovative Tools']}
                className="inline-flex"
                textClassName="text-gradient bg-[length:200%_auto] animate-gradient-shift"
                interval={2200}
              />{' '}
              <BlurText text="&amp;" className="inline" delay={450} duration={0.6} as="span" />
            </span>
            <BlurText text="Power Your Business" className="block mt-2 text-gradient overflow-visible pb-1" delay={650} duration={0.6} as="span" />
          </h1>

          {/* Sub */}
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            From expert web development and design services to cutting-edge AI products — we deliver comprehensive digital solutions that transform your business and drive innovation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <MagneticButton strength={0.25}>
              <Button asChild size="lg" className="gradient-primary shadow-glow text-base px-8">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button asChild variant="outline" size="lg" className="text-base px-8">
                <Link href="/portfolio">View Case Studies</Link>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* ── Hero Visual (code editor mockup) ── */}
        <HeroVisual />
      </div>

      {/* ── Trust bar ── */}
      <ScrollReveal animation="fade-up" delay={400} className="mt-16 pt-10 border-t border-border">
        <p className="text-sm text-muted-foreground text-center mb-8">
          Trusted by engineering teams at companies like
        </p>
        <LogoLoop
          logos={companyLogos}
          speed={60}
          direction="left"
          gap={0}
          pauseOnHover
          fadeOut
          fadeOutColor="hsl(var(--background))"
          ariaLabel="Trusted client logos"
        />
      </ScrollReveal>
    </AuroraBackground>
  );
};

export default HeroSection;
