

'use client';



import { useState, useMemo } from 'react';

import Link from 'next/link';



import Layout from '@/components/layout/Layout';

import { Button } from '@/components/ui/button';

import { Badge } from '@/components/ui/badge';

import { ArrowRight, ExternalLink, Calendar, Users, Clock, CheckCircle2, Layers, Sparkles, ChevronLeft, ChevronRight, Zap, Shield, Heart, Award } from 'lucide-react';

import { usePageLoading } from '@/hooks/usePageLoading';

import { useProjects } from '@/hooks/useProjects';

import { ProjectCard, ProjectCardSkeleton } from '@/components/projects/ProjectCard';

import { PageHeaderSkeleton, SectionSkeleton, CTASkeleton } from '@/components/skeletons';

import { Skeleton } from '@/components/ui/skeleton';

import type { ProjectCategory } from '@/types/project';



type FilterCategory = 'all' | ProjectCategory;



interface CaseStudy {

  id: string;

  title: string;

  client: string;

  category: string;

  image: string;

  duration: string;

  team: string;

  year: string;

  challenge: string;

  solution: string;

  results: string[];

  technologies: string[];

}



const caseStudies: CaseStudy[] = [

  {

    id: 'case-1',

    title: 'Transforming Financial Services with a Modern Dashboard',

    client: 'CapitalFlow Inc.',

    category: 'Web Development',

    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',

    duration: '4 months',

    team: '5 developers',

    year: '2024',

    challenge: 'CapitalFlow needed to replace their legacy reporting system with a modern, real-time analytics dashboard that could handle millions of transactions while providing instant insights to their financial advisors.',

    solution: 'We built a React-based dashboard with real-time data visualization using WebSockets, implemented efficient data caching strategies, and created a modular component library for consistent UI across all features.',

    results: [

      '85% faster report generation',

      '40% increase in user engagement',

      '99.9% uptime achieved',

      '$2M annual cost savings',

    ],

    technologies: ['React', 'TypeScript', 'D3.js', 'WebSocket', 'PostgreSQL', 'Redis'],

  },

  {

    id: 'case-2',

    title: 'Redesigning Healthcare for Better Patient Outcomes',

    client: 'MediCare Plus',

    category: 'UI/UX Design',

    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=500&fit=crop',

    duration: '3 months',

    team: '3 designers',

    year: '2024',

    challenge: 'MediCare Plus struggled with low patient app adoption due to a confusing interface. They needed a complete redesign that would make healthcare management accessible to users of all ages and technical abilities.',

    solution: 'We conducted extensive user research with diverse patient groups, created an accessibility-first design system, and implemented a simplified navigation structure with clear visual hierarchy and intuitive interactions.',

    results: [

      '200% increase in app downloads',

      '4.8 star rating on app stores',

      '65% reduction in support tickets',

      '90% task completion rate',

    ],

    technologies: ['Figma', 'User Research', 'Design System', 'Accessibility', 'Prototyping'],

  },

  {

    id: 'case-3',

    title: 'Building a Scalable E-Commerce Platform',

    client: 'StyleHub',

    category: 'Web Development',

    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',

    duration: '6 months',

    team: '8 developers',

    year: '2023',

    challenge: 'StyleHub was outgrowing their Shopify store and needed a custom solution that could handle their unique inventory management needs, support multiple currencies, and integrate with their warehouse systems.',

    solution: 'We developed a headless e-commerce architecture using Next.js with a custom CMS, implemented advanced inventory management with real-time sync, and built a multi-currency checkout system with Stripe.',

    results: [

      '150% increase in conversion rate',

      '3x faster page load times',

      'Expanded to 12 new markets',

      '$5M+ processed in first quarter',

    ],

    technologies: ['Next.js', 'Stripe', 'Sanity CMS', 'PostgreSQL', 'AWS', 'GraphQL'],

  },

];



const categories = [

  { value: 'all', label: 'All Projects' },

  { value: 'web', label: 'Web Development' },

  { value: 'design', label: 'UI/UX Design' },

  { value: 'branding', label: 'Branding' },

];



const benefits = [

  {

    icon: Zap,

    title: 'Innovation First',

    description: 'We leverage cutting-edge technologies and creative approaches to deliver solutions that push boundaries.',

  },

  {

    icon: Shield,

    title: 'Quality Assurance',

    description: 'Every project undergoes rigorous testing and review to ensure exceptional performance and reliability.',

  },

  {

    icon: Heart,

    title: 'Client-Centric',

    description: 'Your success is our priority. We build long-term partnerships through exceptional service and support.',

  },

  {

    icon: Award,

    title: 'Proven Results',

    description: 'Our track record speaks for itself with measurable outcomes and satisfied clients across industries.',

  },

  {

    icon: Users,

    title: 'Expert Team',

    description: 'Work with seasoned professionals who bring deep expertise and passion to every project.',

  },

  {

    icon: Sparkles,

    title: 'Custom Solutions',

    description: 'We don\'t use templates. Every solution is tailored to your unique needs and business goals.',

  },

];



const CaseStudySkeleton = () => (

  <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">

    <div className="w-full lg:w-1/2">

      <Skeleton className="aspect-[16/10] w-full rounded-2xl" />

    </div>

    <div className="w-full lg:w-1/2 space-y-6">

      <div>

        <Skeleton className="h-6 w-32 mb-3 rounded-full" />

        <Skeleton className="h-8 w-full mb-2" />

        <Skeleton className="h-5 w-40" />

      </div>

      <div className="space-y-4">

        <Skeleton className="h-4 w-full" />

        <Skeleton className="h-4 w-full" />

        <Skeleton className="h-4 w-3/4" />

      </div>

      <div className="grid grid-cols-2 gap-2">

        {Array.from({ length: 4 }).map((_, i) => (

          <Skeleton key={i} className="h-6 w-full" />

        ))}

      </div>

      <div className="flex flex-wrap gap-2">

        {Array.from({ length: 6 }).map((_, i) => (

          <Skeleton key={i} className="h-8 w-20 rounded-full" />

        ))}

      </div>

    </div>

  </div>

);



const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const { isLoading: pageLoading } = usePageLoading({ minLoadTime: 1000 });
  const { projects, loading: projectsLoading, error } = useProjects(100, 1);



  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProjects, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: FilterCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };



  const isLoading = pageLoading || projectsLoading;



  if (isLoading) {

    return (

      <Layout>

<PageHeaderSkeleton />

        <SectionSkeleton cardCount={8} cardVariant="project" columns={4} title={false} />

        <section className="py-20">

          <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center mb-12">

              <Skeleton className="h-6 w-28 mx-auto mb-4 rounded-full" />

              <Skeleton className="h-10 w-72 mx-auto mb-4" />

              <Skeleton className="h-5 w-96 max-w-full mx-auto" />

            </div>

            <div className="space-y-16">

              {Array.from({ length: 3 }).map((_, i) => (

                <CaseStudySkeleton key={i} />

              ))}

            </div>

          </div>

        </section>

        <CTASkeleton />

      </Layout>

    );

  }



  return (

    <Layout>

{/* Hero Section */}

      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/50 to-background">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center">

            <Badge variant="outline" className="mb-4">Our Work</Badge>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">

              Projects That

              <span className="text-gradient"> Speak Results</span>

            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">

              From startups to enterprises, we've helped businesses transform their digital presence.

              Explore our portfolio and see the impact of thoughtful design and development.

            </p>

          </div>

        </div>

      </section>



      {/* Image Gallery Section */}

      <section className="py-16 bg-background">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">

            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">

              Project Gallery

            </h2>

            <div className="flex flex-wrap gap-2">

              {categories.map((category) => (

                <button

                  key={category.value}

                  onClick={() => handleCategoryChange(category.value as FilterCategory)}

                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${

                    activeCategory === category.value

                      ? 'gradient-primary text-primary-foreground shadow-glow'

                      : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'

                  }`}

                >

                  {category.label}

                </button>

              ))}

            </div>

          </div>



          {projectsLoading ? (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {Array.from({ length: 6 }).map((_, i) => (

                <ProjectCardSkeleton key={i} variant="gallery" />

              ))}

            </div>

          ) : paginatedProjects.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} variant="gallery" index={index} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        className={`w-10 h-10 ${currentPage === page ? 'gradient-primary' : ''}`}
                      >
                        {page}
                      </Button>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="gap-1"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {error && (
                <p className="text-center text-xs text-amber-600/70 mt-3">{error}</p>
              )}
            </>
          ) : (

            <div className="flex flex-col items-center justify-center py-20 text-center w-full">

              <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mb-6">

                <Layers className="w-12 h-12 text-muted-foreground" />

              </div>

              <h3 className="text-xl font-semibold text-foreground mb-2">

                No projects found

              </h3>

              <p className="text-muted-foreground max-w-md">

                {activeCategory === 'all'

                  ? 'No projects available at the moment. Check back soon!'

                  : `No ${categories.find((c) => c.value === activeCategory)?.label.toLowerCase()} projects found. Try selecting a different category.`}

              </p>

              <button

                onClick={() => setActiveCategory('all')}

                className="mt-6 px-6 py-2 rounded-lg gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"

              >

                View All Projects

              </button>

            </div>

          )}



        </div>

      </section>



      {/* Case Studies Section */}

      <section className="py-20 bg-secondary/30">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">

            <Badge variant="outline" className="mb-4">Case Studies</Badge>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">

              Deep Dives Into Our

              <span className="text-gradient"> Best Work</span>

            </h2>

            <p className="text-muted-foreground max-w-2xl mx-auto">

              Explore detailed case studies that showcase our process, challenges overcome,

              and the measurable results we delivered for our clients.

            </p>

          </div>



          <div className="space-y-16">

            {caseStudies.map((study, index) => (

              <div

                key={study.id}

                className={`flex flex-col ${

                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'

                } gap-8 lg:gap-12 items-center`}

              >

                {/* Image */}

                <div className="w-full lg:w-1/2">

                  <div className="relative group rounded-2xl overflow-hidden shadow-card">

                    <img

                      src={study.image}

                      alt={study.title}

                      className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"

                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 text-sm text-muted-foreground">

                      <span className="flex items-center gap-1">

                        <Calendar className="w-4 h-4" />

                        {study.year}

                      </span>

                      <span className="flex items-center gap-1">

                        <Clock className="w-4 h-4" />

                        {study.duration}

                      </span>

                      <span className="flex items-center gap-1">

                        <Users className="w-4 h-4" />

                        {study.team}

                      </span>

                    </div>

                  </div>

                </div>



                {/* Content */}

                <div className="w-full lg:w-1/2 space-y-6">

                  <div>

                    <Badge className="mb-3">{study.category}</Badge>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">

                      {study.title}

                    </h3>

                    <p className="text-muted-foreground">Client: {study.client}</p>

                  </div>



                  <div className="space-y-4">

                    <div>

                      <h4 className="font-semibold text-foreground mb-2">The Challenge</h4>

                      <p className="text-muted-foreground text-sm leading-relaxed">

                        {study.challenge}

                      </p>

                    </div>

                    <div>

                      <h4 className="font-semibold text-foreground mb-2">Our Solution</h4>

                      <p className="text-muted-foreground text-sm leading-relaxed">

                        {study.solution}

                      </p>

                    </div>

                  </div>



                  <div className="grid grid-cols-2 gap-2">

                    {study.results.map((result, i) => (

                      <div key={i} className="flex items-start gap-2">

                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />

                        <span className="text-sm text-foreground">{result}</span>

                      </div>

                    ))}

                  </div>



                  <div className="flex flex-wrap gap-2">

                    {study.technologies.map((tech) => (

                      <Badge key={tech} variant="secondary" className="text-xs">

                        {tech}

                      </Badge>

                    ))}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>



      {/* Benefits Section */}

      <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-secondary/20">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">

              Why Choose <span className="text-gradient">Orbix</span>

            </h2>

            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">

              We combine technical expertise with creative excellence to deliver solutions that exceed expectations.

            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {benefits.map((benefit, index) => (

              <div

                key={benefit.title}

                className="bg-card p-8 rounded-2xl border border-border hover-lift animate-fade-in-up"

                style={{ animationDelay: `${index * 0.1}s` }}

              >

                <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-6 shadow-glow mx-auto">

                  <benefit.icon className="w-8 h-8 text-primary-foreground" />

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



      {/* CTA Section */}

      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center">

            <Badge variant="outline" className="mb-4">Start Your Project</Badge>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">

              Ready to Create Something

              <span className="text-gradient"> Amazing?</span>

            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">

              Let's collaborate and bring your vision to life. Our team is ready to help you

              achieve your goals with tailored solutions.

            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <Button asChild size="lg" className="gradient-primary shadow-glow">

                <Link href="/contact">

                  Start a Project

                  <ArrowRight className="ml-2 h-4 w-4" />

                </Link>

              </Button>

              <Button asChild variant="outline" size="lg">

                <Link href="/services">View Services</Link>

              </Button>

            </div>

          </div>

        </div>

      </section>

    </Layout>

  );

};



export default Portfolio;