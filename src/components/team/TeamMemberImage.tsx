'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TeamMemberImageProps {
  src?: string;
  name: string;
  alt?: string;
  className?: string;
}

const TeamMemberImage = ({ src, name, alt, className }: TeamMemberImageProps) => {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  if (showPlaceholder) {
    return (
      <div
        className={cn(
          'w-full h-full gradient-primary opacity-20 flex items-center justify-center bg-muted',
          className,
        )}
        aria-hidden
      >
        <span className="font-display text-5xl font-bold text-primary/50">
          {name.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt ?? name}
      className={cn('w-full h-full object-cover', className)}
      onError={() => setFailed(true)}
    />
  );
};

export default TeamMemberImage;
