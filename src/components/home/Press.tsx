import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import { Newspaper, ExternalLink, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pressItems = [
  {
    title: 'Orbix Raises $10M Series A to Transform Web Development',
    publication: 'TechCrunch',
    date: 'March 2024',
    excerpt: 'The San Francisco-based agency is revolutionizing how companies build and deploy web applications with AI-powered tools.',
    url: '#',
  },
  {
    title: 'How Orbix is Redefining the Agency Model',
    publication: 'Forbes',
    date: 'February 2024',
    excerpt: 'A deep dive into the company\'s unique approach combining technical excellence with strategic consulting.',
    url: '#',
  },
  {
    title: 'The Future of AI in Web Development: An Interview with Orbix\'s CEO',
    publication: 'Wired',
    date: 'January 2024',
    excerpt: 'Insights on how artificial intelligence is reshaping the web development landscape.',
    url: '#',
  },
  {
    title: 'Orbix Named One of the Top 10 Tech Startups to Watch',
    publication: 'Business Insider',
    date: 'December 2023',
    excerpt: 'Recognition for rapid growth and innovative solutions in the enterprise software space.',
    url: '#',
  },
];

const Press = () => {
  return (
    <section className="py-20 lg:py-28 bg-card border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Press & Media
          </h2>
          <p className="text-muted-foreground text-lg">
            Featured in leading publications and media outlets
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {pressItems.map((item, index) => (
              <AnimatedSection
                key={item.title}
                animation="scale-in"
                delay={index * 80}
                className="p-6 bg-secondary/50 border border-border rounded-xl hover:border-primary/30 hover-lift transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <Newspaper className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-medium">{item.publication}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {item.excerpt}
                </p>
                <Button asChild variant="ghost" size="sm" className="p-0 h-auto">
                  <a href={item.url} className="flex items-center gap-2 text-primary hover:text-primary/80">
                    Read More
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </AnimatedSection>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={200} className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <a href="#contact">
              Contact Our Press Team
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Press;
