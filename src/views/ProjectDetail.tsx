'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import { useProject } from '@/hooks/useProjects';
import { ProjectGalleryGrid } from '@/components/projects/ProjectGalleryGrid';
import { ProjectCard } from '@/components/projects/ProjectCard';
import {
  getProjectAbout,
  getProjectChallenge,
  getProjectOrganizationContent,
  getProjectResults,
  getProjectSolution,
  getProjectChallengeList,
  getProjectSolutionList,
  getProjectGalleryImages,
} from '@/services/projectService';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

function ProjectSectionTitle({ title }: { title: string }) {
  return (
    <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-tight mb-6">
      {title}
      <span className="text-primary">.</span>
    </h2>
  );
}

const ProjectDetail = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { project, loading, projects } = useProject(id);

  if (loading) {
    return (
      <Layout>
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-8 animate-pulse">
          <div className="h-4 w-16 bg-muted rounded" />
          <div className="flex justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-muted rounded-xl" />
              <div className="h-10 w-48 bg-muted rounded" />
            </div>
            <div className="h-4 w-24 bg-muted rounded" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-muted rounded" />
            <div className="h-4 w-full bg-muted rounded" />
            <div className="h-4 w-3/4 bg-muted rounded" />
          </div>
          <div className="aspect-[16/10] bg-muted rounded-2xl" />
        </div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The project you&apos;re looking for doesn&apos;t exist.
            </p>
            <Button asChild>
              <Link href="/portfolio">View All Projects</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const otherProjects = projects.filter((item) => item.id !== id).slice(0, 3);
  const challengeList = getProjectChallengeList(project);
  const solutionList = getProjectSolutionList(project);
  const results = getProjectResults(project);
  const galleryImages = getProjectGalleryImages(project);
  const aboutText = getProjectAbout(project);
  const organizationLines = getProjectOrganizationContent(project);
  const hasGallery = galleryImages.length > 0;
  const hasCaseStudy =
    challengeList.length > 0 ||
    solutionList.length > 0 ||
    Boolean(getProjectChallenge(project)) ||
    Boolean(getProjectSolution(project));

  return (
    <Layout>
      <article className="pt-24 pb-8 lg:pt-28">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/portfolio">Portfolio</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{project.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="flex items-start justify-between gap-6 mb-8">
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                {project.logo && (
                  <img
                    src={project.logo}
                    alt={`${project.title} logo`}
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0"
                  />
                )}
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
                  {project.title}
                </h1>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0 pt-2 whitespace-nowrap"
                >
                  Visit Website
                </a>
              )}
            </div>

            {(project.subtitle || project.description) && (
              <div className="mb-10 max-w-4xl space-y-3">
                {project.subtitle && (
                  <p className="text-base sm:text-lg text-primary/90">{project.subtitle}</p>
                )}
                {project.description && (
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>
            )}

            {hasGallery && (
              <div className="mb-16 lg:mb-20">
                <ProjectGalleryGrid project={project} variant="hero" maxImages={1} />
              </div>
            )}
          </AnimatedSection>
        </div>
      </article>

      {(aboutText || organizationLines.length > 0) && (
        <section className="py-12 lg:py-20 border-t border-border/40">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-20">
            {aboutText && (
              <AnimatedSection>
                <ProjectSectionTitle title="About" />
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">
                  {aboutText}
                </p>
              </AnimatedSection>
            )}

            {organizationLines.length > 0 && (
              <AnimatedSection delay={100}>
                <ProjectSectionTitle title="Our Organization" />
                <div className="space-y-4 max-w-4xl">
                  {organizationLines.map((line) => (
                    <p
                      key={line}
                      className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>
        </section>
      )}

      {hasCaseStudy && (
        <section className="py-12 lg:py-16 border-t border-border/40">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
              {(challengeList.length > 0 || getProjectChallenge(project)) && (
                <AnimatedSection>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                    The Challenge
                  </h2>
                  {challengeList.length > 1 ? (
                    <ul className="space-y-3 text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {challengeList.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {getProjectChallenge(project)}
                    </p>
                  )}
                </AnimatedSection>
              )}

              {(solutionList.length > 0 || getProjectSolution(project)) && (
                <AnimatedSection delay={100}>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                    Our Solution
                  </h2>
                  {solutionList.length > 1 ? (
                    <ul className="space-y-3 text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {solutionList.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {getProjectSolution(project)}
                    </p>
                  )}
                </AnimatedSection>
              )}
            </div>
          </div>
        </section>
      )}

      {results.length > 0 && (
        <section className="py-12 lg:py-16 border-t border-border/40">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {results.map((result, index) => (
                <AnimatedSection key={result} animation="scale-in" delay={index * 80}>
                  <div className="flex gap-3 p-4 rounded-xl border border-border/40 bg-card/50">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground leading-relaxed">{result}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasGallery && (
        <section className="py-16 lg:py-24">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-10 lg:mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                Results.
              </h2>
            </AnimatedSection>

            <AnimatedSection>
              <ProjectGalleryGrid project={project} variant="full" maxImages={4} />
            </AnimatedSection>
          </div>
        </section>
      )}

      {(project.liveUrl || project.github) && (
        <section className="py-8 border-t border-border/40">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button asChild variant="outline" size="sm">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild variant="outline" size="sm">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Source Code
                </a>
              </Button>
            )}
          </div>
        </section>
      )}

      {otherProjects.length > 0 && (
        <section className="py-16 lg:py-24 border-t border-border/40">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="flex items-center justify-between mb-10">
              <h2 className="font-display text-2xl font-bold text-foreground">More Projects</h2>
              <Link
                href="/portfolio"
                className="text-muted-foreground hover:text-foreground text-sm inline-flex items-center gap-2 transition-colors"
              >
                See All
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((proj, index) => (
                <AnimatedSection key={proj.id} animation="scale-in" delay={index * 80}>
                  <ProjectCard project={proj} variant="gallery" index={index} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 lg:py-20 border-t border-border/40">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Have a Project in Mind?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Let&apos;s discuss how we can help bring your vision to life.
            </p>
            <Button asChild className="gradient-primary shadow-glow">
              <Link href="/contact">Start a Conversation</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
