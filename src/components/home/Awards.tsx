import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import { Award, Trophy, Star, Medal } from 'lucide-react';

const awards = [
  {
    icon: Trophy,
    title: 'Best Web Development Agency 2024',
    organization: 'Tech Excellence Awards',
    year: '2024',
    description: 'Recognized for excellence in web development and innovation',
  },
  {
    icon: Award,
    title: 'Top Design Agency',
    organization: 'Design World',
    year: '2023',
    description: 'Awarded for outstanding UI/UX design work',
  },
  {
    icon: Star,
    title: 'Customer Choice Award',
    organization: 'Software Review',
    year: '2023',
    description: 'Highest rated agency by client satisfaction',
  },
  {
    icon: Medal,
    title: 'Innovation in AI',
    organization: 'AI Summit',
    year: '2024',
    description: 'Pioneering AI integration in web applications',
  },
];

const Awards = () => {
  return (
    <section className="py-20 lg:py-28 gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Awards & Recognition
          </h2>
          <p className="text-muted-foreground text-lg">
            Our commitment to excellence has been recognized by industry leaders
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <AnimatedSection
                key={award.title}
                animation="scale-in"
                delay={index * 80}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/30 hover-lift transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <award.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-primary font-medium mb-1">
                  {award.organization}
                </p>
                <p className="text-xs text-muted-foreground mb-3">{award.year}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {award.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={200} className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Committed to delivering excellence in every project
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Awards;
