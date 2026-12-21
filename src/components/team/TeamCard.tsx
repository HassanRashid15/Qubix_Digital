'use client';

import { useRouter } from 'next/navigation';
import { Linkedin, Twitter, Github, Mail, ArrowRight } from 'lucide-react';
import TeamMemberImage from '@/components/team/TeamMemberImage';
import type { TeamMember } from '@/types/team';

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

const TeamCard = ({ member, index }: TeamCardProps) => {
  const router = useRouter();

  const handleCardClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    router.push(`/team/${encodeURIComponent(member.slug)}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-card border border-border rounded-3xl overflow-hidden animate-fade-in-up cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <TeamMemberImage
          src={member.image}
          name={member.name}
          alt={`${member.name} - ${member.role}`}
          className="transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        
        {/* Social Links */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          {member.social.linkedin && (
            <a
              href={member.social.linkedin}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-md"
              aria-label={`${member.name}'s LinkedIn`}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          {member.social.twitter && (
            <a
              href={member.social.twitter}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-md"
              aria-label={`${member.name}'s Twitter`}
            >
              <Twitter className="w-4 h-4" />
            </a>
          )}
          {member.social.github && (
            <a
              href={member.social.github}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-md"
              aria-label={`${member.name}'s GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {member.social.email && (
            <a
              href={`mailto:${member.social.email}`}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-md"
              aria-label={`Email ${member.name}`}
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Content overlay at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm text-primary text-xs font-medium">
              {member.role}
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold text-foreground mb-2">
            {member.name}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
            {member.bio || ''}
          </p>
        </div>
      </div>

      {/* View Profile Link */}
      <div
        className="flex items-center justify-between p-5 border-t border-border group/link hover:bg-secondary/50 transition-colors"
      >
        <span className="text-sm font-medium text-foreground">View Full Profile</span>
        <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover/link:translate-x-1" />
      </div>
    </div>
  );
};

export default TeamCard;
