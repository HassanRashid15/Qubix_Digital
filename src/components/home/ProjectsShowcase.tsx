

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { BlurText } from '@/components/reactbits/BlurText';
import { Badge } from '@/components/ui/badge';
import { ProjectCard, ProjectCardSkeleton } from '@/components/projects/ProjectCard';
import { useProjects } from '@/hooks/useProjects';

const ProjectsShowcase = () => {
  const { projects, loading, error } = useProjects(4, 1);

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">Our Work</Badge>
          <BlurText
            text="Featured Projects"
            className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4"
            as="h2"
          />
          <p className="text-muted-foreground text-lg">
            A glimpse of our recent work and the results we&apos;ve achieved
          </p>
        </ScrollReveal>

        {loading && (
          <div className="grid sm:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <ProjectCardSkeleton key={i} variant="showcase" />
            ))}
          </div>
        )}

        {!loading && projects.length > 0 && (
          <>
            <div className="grid sm:grid-cols-2 gap-8" style={{ gridAutoRows: '1fr' }}>
              {projects.map((project, index) => (
                <ScrollReveal key={project.id} animation="scale-in" delay={index * 100}>
                  <ProjectCard project={project} variant="showcase" index={index} />
                </ScrollReveal>
              ))}
            </div>

            {error && (
              <p className="text-center text-xs text-amber-600/80 mt-4">{error}</p>
            )}

            <ScrollReveal animation="fade-up" delay={200} className="text-center mt-10">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                View All Projects <ArrowUpRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </>
        )}

        {!loading && projects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-2">No projects available yet.</p>
            {error && (
              <p className="text-xs text-amber-600/80 max-w-md mx-auto">{error}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
