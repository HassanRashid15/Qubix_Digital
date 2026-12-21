
'use client';

import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import ServicesOverview from '@/components/home/ServicesOverview';
import ProjectsShowcase from '@/components/home/ProjectsShowcase';
import Testimonials from '@/components/home/Testimonials';
import StatsSection from '@/components/home/StatsSection';
import CTASection from '@/components/home/CTASection';
import Clients from '@/components/home/Clients';
import Awards from '@/components/home/Awards';
import Press from '@/components/home/Press';
import { usePageLoading } from '@/hooks/usePageLoading';
import { 
  HeroSkeleton, 
  SectionSkeleton, 
  StatsSkeleton, 
  TestimonialSkeleton, 
  CTASkeleton 
} from '@/components/skeletons';

const Index = () => {
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });

  return (
    <Layout>
        {isLoading ? (
          <>
            <HeroSkeleton />
            <SectionSkeleton cardCount={3} cardVariant="service" columns={3} />
            <SectionSkeleton cardCount={4} cardVariant="project" columns={4} />
            <StatsSkeleton count={4} />
            <TestimonialSkeleton />
            <CTASkeleton />
          </>
        ) : (
          <>
            <HeroSection />
            <Clients />
            <ServicesOverview />
            <ProjectsShowcase />
            <StatsSection />
            <Awards />
            <Press />
            <Testimonials />
            <CTASection />
          </>
        )}
      </Layout>
  );
};

export default Index;
