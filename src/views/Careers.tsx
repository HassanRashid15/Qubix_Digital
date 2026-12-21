
'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Briefcase, MapPin, Clock, Users, Heart, Zap, Coffee, Laptop, ArrowRight, Target, Lightbulb, Shield, Award } from 'lucide-react';
import { usePageLoading } from '@/hooks/usePageLoading';
import { PageHeaderSkeleton, SectionSkeleton, CTASkeleton } from '@/components/skeletons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

import JobApplicationModal from '@/components/careers/JobApplicationModal';
import JobDetailModal from '@/components/careers/JobDetailModal';
import HiringProcess from '@/components/careers/HiringProcess';
import { jobPositions, benefitsData, coreValuesData } from '@/data/careersData';

// Icon mapping for benefits and core values
const benefitIcons = {
  'Remote-First': Laptop,
  'Health & Wellness': Heart,
  'Learning Budget': Zap,
  'Flexible Hours': Coffee,
  'Team Retreats': Users,
  'Equity Options': Briefcase,
};

const coreValueIcons = {
  'Excellence': Target,
  'Innovation': Lightbulb,
  'Integrity': Shield,
  'Collaboration': Users,
  'Empathy': Heart,
  'Growth': Award,
};

// Merge icons with data
const benefits = benefitsData.map(benefit => ({
  ...benefit,
  icon: benefitIcons[benefit.title as keyof typeof benefitIcons] || Heart,
}));

const coreValues = coreValuesData.map(value => ({
  ...value,
  icon: coreValueIcons[value.title as keyof typeof coreValueIcons] || Target,
}));

const openPositions = jobPositions;

const Careers = () => {
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });
  const [selectedJob, setSelectedJob] = useState<typeof openPositions[0] | null>(null);

  if (isLoading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
          <SectionSkeleton cardCount={6} cardVariant="service" columns={3} />
          <SectionSkeleton cardCount={6} cardVariant="service" columns={2} />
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
                <Briefcase className="w-4 h-4" />
                <span>We're Hiring</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
                Build Your <span className="text-gradient">Career</span> With Us
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Join a team of passionate innovators who are shaping the future of digital experiences. We're always looking for talented people to grow with us.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Why Join Orbix?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We offer more than just a job. Here's what makes working with us special.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="bg-card p-8 rounded-2xl border border-border hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 shadow-glow">
                    <benefit.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hiring Process Section */}
        <HiringProcess />

        {/* Open Positions Section */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Open Positions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find your perfect role and become part of our growing team.
              </p>
            </div>
            <div className="max-w-4xl mx-auto space-y-6">
              {openPositions.map((position, index) => (
                <div
                  key={position.id}
                  className="bg-card p-6 sm:p-8 rounded-2xl border border-border hover-lift animate-fade-in-up group cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          {position.department}
                        </span>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                          <MapPin className="w-4 h-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                          <Clock className="w-4 h-4" />
                          {position.type}
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {position.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {position.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <Button 
                        className="gradient-primary shadow-glow group-hover:scale-105 transition-transform"
                        onClick={() => setSelectedJob(position)}
                      >
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-fade-in-up">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Our Culture
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  At Orbix, we believe that great work comes from happy, empowered people. We've built a culture where creativity thrives, ideas are valued, and everyone has a voice.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We celebrate diversity, encourage continuous learning, and support each other in achieving both professional and personal goals. When you join us, you're not just an employee — you're a valued member of our family.
                </p>
                <Button asChild className="gradient-primary shadow-glow">
                  <Link href="/team">Meet Our Team</Link>
                </Button>
              </div>
              <div className="relative animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                    alt="Orbix team collaboration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-xl gradient-primary shadow-glow flex items-center justify-center">
                  <div className="text-center text-primary-foreground">
                    <div className="text-3xl font-bold">20+</div>
                    <div className="text-sm opacity-90">Countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-secondary/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our Core <span className="text-gradient">Values</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                These principles guide everything we do, from how we build products to how we treat each other.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <div
                  key={value.title}
                  className="bg-card p-8 rounded-2xl border border-border hover-lift animate-fade-in-up text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-glow mx-auto">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Don't See Your Role?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're always looking for talented individuals. Send us your resume and let us know how you can contribute to our mission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="gradient-primary shadow-glow">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/about">Learn About Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Job Detail Modal */}
        <JobDetailModal
          isOpen={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          position={selectedJob}
        />
      </Layout>
    </>
  );
};

export default Careers;
