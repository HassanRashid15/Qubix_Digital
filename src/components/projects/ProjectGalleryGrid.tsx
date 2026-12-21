

import type { Project } from '@/types/project';
import { getProjectGalleryImages } from '@/services/projectService';

function hasImage(url?: string): url is string {
  return Boolean(url?.trim());
}

function GalleryImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  if (!hasImage(src)) {
    return <div className={`bg-muted gradient-primary opacity-20 ${className ?? ''}`} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = 'none';
      }}
    />
  );
}

interface ProjectGalleryGridProps {
  project: Project;
  /** Max images to show in the grid */
  maxImages?: number;
  /** compact = small grid inside cards, full = 2x2 case-study grid, hero = single full-width shot */
  variant?: 'compact' | 'full' | 'hero';
  className?: string;
}

export function ProjectGalleryGrid({
  project,
  maxImages = 4,
  variant = 'compact',
  className = '',
}: ProjectGalleryGridProps) {
  const screenshots = getProjectGalleryImages(project).slice(0, maxImages);

  if (variant === 'hero') {
    const src = screenshots[0] ?? project.image;
    if (!hasImage(src)) {
      return (
        <div className={`w-full aspect-[16/10] rounded-2xl bg-muted gradient-primary opacity-20 ${className}`} />
      );
    }
    return (
      <div className={`rounded-2xl overflow-hidden bg-muted ${className}`}>
        <GalleryImage
          src={src}
          alt={project.title}
          className="w-full h-auto object-cover object-top"
        />
      </div>
    );
  }

  if (screenshots.length === 0) {
    if (project.image) {
      return (
        <GalleryImage
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover ${className}`}
        />
      );
    }
    return (
      <div className={`w-full h-full bg-muted gradient-primary opacity-20 ${className}`} />
    );
  }

  if (screenshots.length === 1 && variant === 'compact') {
    return (
      <GalleryImage
        src={screenshots[0]}
        alt={project.title}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (variant === 'compact') {
    const gridClass =
      screenshots.length === 2
        ? 'grid-cols-2'
        : screenshots.length === 3
          ? 'grid-cols-3'
          : 'grid-cols-2 grid-rows-2';

    return (
      <div className={`grid ${gridClass} gap-0.5 w-full h-full ${className}`}>
        {screenshots.map((src, index) => (
          <GalleryImage
            key={`${project.id}-${src}-${index}`}
            src={src}
            alt={`${project.title} screenshot ${index + 1}`}
            className="w-full h-full object-cover"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {screenshots.map((src, index) => (
        <div
          key={`${project.id}-${src}-${index}`}
          className="rounded-2xl overflow-hidden bg-muted border border-border/30"
        >
          <GalleryImage
            src={src}
            alt={`${project.title} screenshot ${index + 1}`}
            className="w-full h-auto object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}
