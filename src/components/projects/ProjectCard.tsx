



import Link from 'next/link';

import { ArrowRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';

import { motion } from 'framer-motion';

import { Badge } from '@/components/ui/badge';

import { TiltCard } from '@/components/reactbits/TiltCard';

import { ProjectGalleryGrid } from '@/components/projects/ProjectGalleryGrid';

import type { Project } from '@/types/project';



function hasImage(url?: string): url is string {

  return Boolean(url?.trim());

}



function ProjectImage({

  src,

  alt,

  className,

}: {

  src?: string;

  alt: string;

  className?: string;

}) {

  if (!hasImage(src)) {

    return <div className={`w-full h-full gradient-primary opacity-20 ${className ?? ''}`} />;

  }



  return (

    <img

      src={src}

      alt={alt}

      className={className}

      onError={(e) => {

        (e.target as HTMLImageElement).style.display = 'none';

      }}

    />

  );

}



interface ProjectCardProps {

  project: Project;

  variant?: 'showcase' | 'gallery';

  index?: number;

  className?: string;

}



export function ProjectCard({

  project,

  variant = 'gallery',

  index = 0,

  className = '',

}: ProjectCardProps) {

  const href = `/portfolio/${project.id}`;



  if (variant === 'showcase') {

    return (

      <TiltCard tiltAmount={5} className={`h-full ${className}`}>

        <Link

          href={href}

          className="group block h-full"

          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}

        >

          <div className="relative overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/40 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 h-full">

            <div className="aspect-[16/10] overflow-hidden relative bg-muted">

              <ProjectImage

                src={project.image}

                alt={project.title}

                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"

              />



              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />



              {project.categoryLabel && (

                <div className="absolute top-4 left-4">

                  <Badge className="gradient-primary text-primary-foreground shadow-lg text-xs">

                    {project.categoryLabel}

                  </Badge>

                </div>

              )}



              <motion.div

                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"

                initial={{ scale: 0.8 }}

                whileHover={{ scale: 1 }}

              >

                <ArrowUpRight className="w-4 h-4 text-primary" />

              </motion.div>



              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-1.5">
                  {project.logo && (
                    <img
                      src={project.logo}
                      alt={`${project.title} logo`}
                      className="w-10 h-10 object-contain shrink-0"
                    />
                  )}
                  <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>

                {project.subtitle && (

                  <p className="text-sm text-primary/90 mb-1 line-clamp-1">{project.subtitle}</p>

                )}

                {project.description && (

                  <p className="text-muted-foreground text-sm line-clamp-2">

                    {project.description}

                  </p>

                )}



                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-secondary/80 text-secondary-foreground backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}



                {(project.client || project.year) && (

                  <div className="flex items-center gap-2 mt-2.5">

                    {project.client && (

                      <span className="text-xs text-muted-foreground">{project.client}</span>

                    )}

                    {project.client && project.year && (

                      <span className="text-xs text-border">·</span>

                    )}

                    {project.year && (

                      <span className="text-xs text-muted-foreground">{project.year}</span>

                    )}

                  </div>

                )}

              </div>

            </div>

          </div>

        </Link>

      </TiltCard>

    );

  }



  return (

    <Link

      href={href}

      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}

      className={`group block h-full animate-fade-in ${className}`}

      style={{ animationDelay: `${index * 50}ms` }}

    >

      <div className="relative h-full bg-card rounded-3xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">

        <div className="absolute -inset-px bg-gradient-to-br from-primary/20 via-transparent to-primary/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />



        <div className="relative aspect-[4/3] overflow-hidden bg-muted">

          <ProjectImage src={project.image} alt={project.title} className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />



          <div className="absolute top-4 left-4 z-10">

            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-md border border-border/50 text-foreground font-medium shadow-lg">

              <Layers className="w-3 h-3 text-primary" />

              {project.category === 'web'

                ? 'Web Dev'

                : project.category === 'design'

                  ? 'Design'

                  : 'Branding'}

            </span>

          </div>



          {project.year && (

            <div className="absolute top-4 right-4 z-10">

              <span className="text-xs px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground font-semibold shadow-lg">

                {project.year}

              </span>

            </div>

          )}



          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">

            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full gradient-primary text-primary-foreground font-medium shadow-glow transform scale-90 group-hover:scale-100 transition-transform duration-300">

              <span className="text-sm">View Project</span>

              <ArrowUpRight className="w-4 h-4" />

            </div>

          </div>

        </div>



        <div className="relative p-5 space-y-4">

          {project.client && (

            <div className="flex items-center gap-2 text-xs text-muted-foreground">

              <Sparkles className="w-3 h-3 text-primary" />

              <span>{project.client}</span>

            </div>

          )}



          <div className="flex items-center gap-2">
            {project.logo && (
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                className="w-8 h-8 object-contain shrink-0"
              />
            )}
            <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">
              {project.title}
            </h3>
          </div>



          {project.subtitle && (

            <p className="text-xs text-primary/80 line-clamp-1">{project.subtitle}</p>

          )}



          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">

            {project.description}

          </p>



          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-lg bg-secondary/80 text-secondary-foreground font-medium"
              >
                {tag}
              </span>
            ))}
          </div>



          <div className="pt-4 border-t border-border/50 flex items-center justify-between">

            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">

              View Details

            </span>

            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">

              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />

            </div>

          </div>

        </div>

      </div>

    </Link>

  );

}



export function ProjectCardSkeleton({ variant = 'gallery' }: { variant?: 'showcase' | 'gallery' }) {

  if (variant === 'showcase') {

    return (

      <div className="relative overflow-hidden rounded-3xl bg-card border border-border h-full animate-pulse">

        <div className="aspect-[16/10] bg-muted" />

        <div className="p-6">

          <div className="h-6 bg-muted rounded-lg w-3/4 mb-2" />

          <div className="h-4 bg-muted rounded-lg w-full mb-1" />

          <div className="h-4 bg-muted rounded-lg w-2/3" />

        </div>

      </div>

    );

  }



  return (

    <div className="relative h-full bg-card rounded-3xl overflow-hidden border border-border animate-pulse">

      <div className="aspect-[4/3] bg-muted" />

      <div className="p-5 space-y-3">

        <div className="h-4 bg-muted rounded w-1/3" />

        <div className="h-6 bg-muted rounded w-2/3" />

        <div className="h-4 bg-muted rounded w-full" />

        <div className="h-4 bg-muted rounded w-5/6" />

      </div>

    </div>

  );

}

