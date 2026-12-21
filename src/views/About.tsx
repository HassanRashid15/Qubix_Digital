'use client';

import Layout from '@/components/layout/Layout';
import { Target, Heart, Users, Lightbulb, Award, Clock } from 'lucide-react';
import { usePageLoading } from '@/hooks/usePageLoading';
import JourneyTimeline from '@/components/JourneyTimeline';
import { PageHeaderSkeleton, SectionSkeleton, CTASkeleton } from '@/components/skeletons';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { TiltCard } from '@/components/reactbits/TiltCard';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { BlurText } from '@/components/reactbits/BlurText';
import { GlowingBadge } from '@/components/reactbits/GlowingBadge';
import { FloatingElement } from '@/components/reactbits/FloatingElement';
import { CountUp } from '@/components/reactbits/CountUp';
import { MagneticButton } from '@/components/reactbits/MagneticButton';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We pursue the highest standards in every line of code we write and every design we create.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We genuinely love what we do, and that enthusiasm shows in the quality of our work.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Great products come from great teams working together with our clients.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We stay ahead of the curve, embracing new technologies and creative solutions.',
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We build trust through transparency, honesty, and delivering on our promises.',
  },
  {
    icon: Clock,
    title: 'Reliability',
    description: 'Our clients count on us to deliver on time, every time, without compromises.',
  },
];

const TimelineSkeleton = () => (
  <section className="py-20 lg:py-28">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <Skeleton className="h-10 w-48 mx-auto mb-4" />
        <Skeleton className="h-5 w-96 max-w-full mx-auto" />
      </div>
      <div className="max-w-4xl mx-auto space-y-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <div className="w-5/12">
              <Skeleton className="h-32 w-full rounded-xl" />
            </div>
            <Skeleton className="w-4 h-4 rounded-full" />
            <div className="w-5/12" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const About = () => {
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });

  if (isLoading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
          <section className="py-20 lg:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div>
                  <Skeleton className="h-10 w-48 mb-6" />
                  <Skeleton className="h-5 w-full mb-2" />
                  <Skeleton className="h-5 w-full mb-2" />
                  <Skeleton className="h-5 w-3/4 mb-6" />
                  <Skeleton className="h-5 w-full mb-2" />
                  <Skeleton className="h-5 w-5/6" />
                </div>
                <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
              </div>
            </div>
          </section>
          <TimelineSkeleton />
          <SectionSkeleton cardCount={6} cardVariant="service" columns={3} />
          <CTASkeleton />
        </Layout>
      </>
    );
  }

  return (
    <>
<Layout>
        {/* Hero Section */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <ScrollReveal animation="fade-down" className="flex justify-center mb-6">
                <GlowingBadge>
                  <span>Our Story</span>
                </GlowingBadge>
              </ScrollReveal>
              <BlurText
                text="We Build Services. We Ship Products. We Innovate."
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6"
                as="h1"
                delay={200}
              />
              <ScrollReveal animation="fade-up" delay={400}>
                <p className="text-lg sm:text-xl text-muted-foreground">
                  Orbix is a digital agency that delivers comprehensive services and develops cutting-edge AI products. We believe in building solutions that transform businesses and creating products that push the boundaries of what's possible.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-fade-in-up">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  At Orbix, our mission is to deliver exceptional digital services and build innovative AI products that transform how businesses operate. We combine expert development with cutting-edge technology to create solutions that drive real results.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From custom web development and design services to AI-powered products and automation tools — we build comprehensive solutions that help businesses scale, innovate, and lead in their industries. No black boxes, no mystery, just results.
                </p>
              </div>
              <div className="relative animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                    alt="Team collaboration at Orbix"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl gradient-primary shadow-glow flex items-center justify-center">
                  <div className="text-center text-primary-foreground">
                    <div className="text-3xl font-bold">5+</div>
                    <div className="text-sm opacity-90">Years</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From a small startup to a globally recognized agency, here's how we've grown.
              </p>
            </div>
            <JourneyTimeline />
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These principles guide everything we do and shape who we are as a company.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} animation="fade-up" delay={index * 100}>
                  <TiltCard tiltAmount={7} className="h-full">
                    <SpotlightCard
                      className="group bg-card p-8 rounded-2xl border border-border h-full hover:border-primary/30 transition-colors duration-300"
                      spotlightColor="rgba(254, 71, 64, 0.06)"
                    >
                      <FloatingElement amplitude={6} duration={3 + index * 0.3} delay={index * 0.4} className="inline-block mb-6">
                        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                          <value.icon className="w-7 h-7 text-primary-foreground" />
                        </div>
                      </FloatingElement>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </SpotlightCard>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's work together to bring your vision to life. Get in touch with our team today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton strength={0.2}>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"
                  >
                    Contact Us
                  </a>
                </MagneticButton>
                <MagneticButton strength={0.15}>
                  <a
                    href="/team"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium border border-border hover:bg-secondary/80 transition-colors"
                  >
                    Meet Our Team
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
