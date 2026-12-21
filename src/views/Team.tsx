
'use client';

import Layout from '@/components/layout/Layout';
import { usePageLoading } from '@/hooks/usePageLoading';
import { PageHeaderSkeleton, SectionSkeleton, CTASkeleton } from '@/components/skeletons';
import TeamCard from '@/components/team/TeamCard';
import { useTeams } from '@/hooks/useTeams';
import type { TeamMember } from '@/types/team';

const Team = () => {
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });
  const { members, loading, error } = useTeams(100, 1);

  if (isLoading || loading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
          <SectionSkeleton cardCount={6} cardVariant="team" columns={3} title={false} />
          <CTASkeleton />
        </Layout>
      </>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Error Loading Team</h1>
            <p className="text-muted-foreground mb-8">{error}</p>
          </div>
        </div>
      </Layout>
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
                <span>Our People</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
                Meet the <span className="text-gradient">Team</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                We're a diverse group of passionate professionals united by our love for creating exceptional digital experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {members.length === 0 ? (
              <div className="max-w-xl mx-auto text-center py-16">
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                  No team members yet
                </h2>
                <p className="text-muted-foreground">
                  Team profiles will appear here once they are published in Supabase
                  (set <code className="text-sm">published</code> to true).
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {members.map((member, index) => (
                  <TeamCard key={member.slug} member={member} index={index} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Want to Join Our Team?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're always looking for talented individuals who share our passion for creating exceptional digital experiences.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Team;
