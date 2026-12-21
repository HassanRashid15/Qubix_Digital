'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { ArrowLeft, ArrowUpRight, Linkedin, Twitter, Github, Mail, Target, Rocket, Award, Sparkles } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import { useTeam } from '@/hooks/useTeams';
import { usePageLoading } from '@/hooks/usePageLoading';
import { PageHeaderSkeleton, SectionSkeleton } from '@/components/skeletons';
import TeamCard from '@/components/team/TeamCard';
import TeamMemberImage from '@/components/team/TeamMemberImage';
import type { TeamMember } from '@/types/team';

const TeamMember = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const router = useRouter();
  const { isLoading } = usePageLoading({ minLoadTime: 800 });
  const { projects: otherProjects } = useProjects(3, 1);
  const { member, loading, error, members } = useTeam(slug);

  useEffect(() => {
    if (!slug) return;
    if (!loading && !isLoading && !member && !error) {
      router.push('/team');
    }
  }, [slug, member, loading, isLoading, error, router]);

  if (!member && !loading && !isLoading && !error) {
    return null;
  }

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Error Loading Profile</h1>
            <p className="text-muted-foreground mb-8">{error}</p>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Team
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  if (isLoading || loading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
          <SectionSkeleton cardCount={2} columns={2} title={false} />
        </Layout>
      </>
    );
  }

  // Get other team members for "More Team" section
  const otherMembers = members.filter(m => m.id !== slug).slice(0, 3);

  return (
    <>
<Layout>
        {/* Back Navigation */}
        <div className="bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/team"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Team</span>
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-16 lg:py-24 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Image */}
              <div className="relative animate-fade-in">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <TeamMemberImage
                    src={member?.image}
                    name={member?.name ?? 'Team member'}
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
              </div>

              {/* Info */}
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <span>{member?.role}</span>
                </div>
                
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  {member?.name}
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {member?.bio}
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {member?.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member?.social.twitter && (
                    <a
                      href={member.social.twitter}
                      className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {member?.social.github && (
                    <a
                      href={member.social.github}
                      className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {member?.social.email && (
                    <a
                      href={`mailto:${member.social.email}`}
                      className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground">Mission</h2>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                "{member?.mission}"
              </p>
            </div>
          </div>
        </section>

        {/* Goals & Expertise Grid */}
        <section className="py-16 lg:py-24 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Goals */}
              <div className="bg-card border border-border rounded-3xl p-8 animate-fade-in-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">Goals</h3>
                </div>
                <ul className="space-y-4">
                  {member?.goals.map((goal, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-3 animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expertise */}
              <div className="bg-card border border-border rounded-3xl p-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">Expertise</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {member?.expertise.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8 animate-fade-in-up">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground">Achievements</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {member?.achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-card border border-border rounded-2xl hover-lift animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <p className="text-foreground font-medium">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* More Team Members */}
        <section className="py-16 lg:py-24 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12 animate-fade-in-up">
              <h2 className="font-display text-3xl font-bold text-foreground">
                Meet More Team Members
              </h2>
              <Link href="/team"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4"
              >
                See All
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherMembers.map((otherMember, index) => (
                <TeamCard key={otherMember.id} member={otherMember} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* More Projects Section */}
        {otherProjects.length > 0 && (
          <section className="py-16 lg:py-24 border-t border-border/40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-10 animate-fade-in-up">
                <h2 className="font-display text-3xl font-bold text-foreground">Featured Projects</h2>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4"
                >
                  See All
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherProjects.map((proj, index) => (
                  <div
                    key={proj.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <Link
                      href={`/portfolio/${proj.id}`}
                      className="group block"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                      <div className="rounded-2xl overflow-hidden border border-border/40 bg-card hover:border-border transition-colors">
                        <div className="aspect-[16/10] overflow-hidden bg-muted">
                          {proj.image ? (
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full gradient-primary opacity-20" />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                            {proj.title}
                          </h3>
                          {proj.subtitle && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                              {proj.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </Layout>
    </>
  );
};

export default TeamMember;
