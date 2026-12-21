import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { CountUp } from '@/components/reactbits/CountUp';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';

const stats = [
  { value: 150, suffix: '+', label: 'Projects Delivered', icon: '🚀' },
  { value: 8, suffix: '+', label: 'Years Experience', icon: '⭐' },
  { value: 50, suffix: '+', label: 'Happy Clients', icon: '❤️' },
  { value: 99, suffix: '%', label: 'Client Satisfaction', icon: '✨' },
];

const StatsSection = () => {
  return (
    <section className="py-16 lg:py-20 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} animation="fade-up" delay={index * 120}>
              <SpotlightCard className="rounded-2xl border border-border bg-card p-6 text-center hover:border-primary/30 transition-colors duration-300">
                <p className="text-2xl mb-2">{stat.icon}</p>
                <p className="font-display text-4xl lg:text-5xl font-bold text-gradient mb-1">
                  <CountUp to={stat.value} suffix={stat.suffix} duration={2.2} />
                </p>
                <p className="text-muted-foreground font-medium text-sm">{stat.label}</p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
