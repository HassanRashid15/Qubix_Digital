import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import { AnimatedSection } from '@/hooks/useScrollAnimation';

const clients = [
  { name: 'Acme Corp', logo: '/logos/acme.svg' },
  { name: 'TechStart', logo: '/logos/techstart.svg' },
  { name: 'InnovateCo', logo: '/logos/innovateco.svg' },
  { name: 'GlobalTech', logo: '/logos/globaltech.svg' },
  { name: 'FutureLabs', logo: '/logos/futurelabs.svg' },
  { name: 'DataDriven', logo: '/logos/datadriven.svg' },
  { name: 'CloudFirst', logo: '/logos/cloudfirst.svg' },
  { name: 'SmartSolutions', logo: '/logos/smartsolutions.svg' },
];

const Clients = () => {
  return (
    <section className="py-20 lg:py-28 bg-card border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className=" text-muted-foreground text-lg">
            We've had the privilege of working with amazing companies across various industries
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {clients.map((client, index) => (
              <AnimatedSection
                key={client.name}
                animation="scale-in"
                delay={index * 80}
                className="flex items-center justify-center p-6 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
              >
                <div className="text-center">
                  <div className="w-32 h-12 mx-auto mb-2 bg-gradient-to-r from-primary/20 to-primary/5 rounded-lg flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all">
                    <span className="text-sm font-semibold text-primary/60 group-hover:text-primary/80">
                      {client.name}
                    </span>
                  </div>
                  {/* TODO: Replace with actual logo images */}
                  {/* <img 
                    src={client.logo} 
                    alt={client.name}
                    className="h-8 w-auto opacity-60 group-hover:opacity-100 transition-opacity"
                  /> */}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={200} className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Join 100+ companies that trust Orbix with their digital transformation
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Clients;
