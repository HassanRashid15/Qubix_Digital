import Link from 'next/link';

import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { MagneticButton } from '@/components/reactbits/MagneticButton';
import { Particles } from '@/components/reactbits/Particles';
import { BlurText } from '@/components/reactbits/BlurText';
import { GlowingBadge } from '@/components/reactbits/GlowingBadge';
import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="scale-in">
          <div className="relative overflow-hidden rounded-3xl gradient-primary p-8 sm:p-12 lg:p-16 text-center shadow-glow">
            {/* Particles overlay */}
            <div className="absolute inset-0 opacity-40">
              <Particles quantity={60} color="hsl(0, 0%, 100%)" speed={0.2} />
            </div>

            {/* Animated rings */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <motion.div
                className="absolute top-0 left-0 w-40 h-40 border border-white rounded-full -translate-x-1/2 -translate-y-1/2"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-60 h-60 border border-white rounded-full translate-x-1/3 translate-y-1/3"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white rounded-full"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium animate-bounce-subtle">
                  <MessageCircle className="w-4 h-4" />
                  <span>Let's Talk</span>
                </div>
              </div>

              <BlurText
                text="Ready to Start Your Next Project?"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                as="h2"
                delay={100}
              />

              <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
                Get in touch with us today and let's discuss how we can bring your vision to life.
                Free consultation, no obligations.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticButton strength={0.2}>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90 text-base px-8 shadow-lg"
                  >
                    <Link href="/contact">
                      Get in Touch
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </MagneticButton>
                <MagneticButton strength={0.15}>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 text-base px-8"
                  >
                    <Link href="/services">View Services</Link>
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;
