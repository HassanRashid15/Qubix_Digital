import { Quote } from 'lucide-react';
import { BlurText } from '@/components/reactbits/BlurText';
import { ScrollReveal } from '@/components/reactbits/ScrollReveal';
import LogoLoop from '@/components/reactbits/LogoLoop';

const testimonials = [
  {
    content: "Orbix transformed our outdated website into a modern, high-converting platform. Their attention to detail and technical expertise is unmatched.",
    author: "Sarah Chen",
    role: "CEO, TechStartup Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    content: "The team delivered our e-commerce platform ahead of schedule. Sales increased by 150% within the first three months of launch.",
    author: "Michael Roberts",
    role: "Founder, ShopFlow",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    content: "Exceptional UI/UX design that perfectly captures our brand identity. Our users love the new interface and engagement has skyrocketed.",
    author: "Emily Watson",
    role: "Product Manager, FinanceApp",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    content: "Orbix completed their tasks, and the integration worked seamlessly. The team delivered outputs as scheduled and responded to all our queries and concerns.",
    author: "Nicole Johnson",
    role: "President, The Baby Sleep Site",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
  },
  {
    content: "The service provider has listened to our needs, duly communicated through virtual meetings, and regularly provided updates through Slack.",
    author: "Eugin Song",
    role: "MD, RentLondonFlat.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    content: "Orbix has been efficient in solving problems and has a good understanding of troubleshooting. The development time is prompt.",
    author: "Scott Smith",
    role: "Principal, SJSmith Support Services",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    content: "Orbix delivered a bug-free website and improved its frontend. The team was flexible and responsive to needs, showcasing strong communication skills.",
    author: "Dmitrii Vorontsov",
    role: "Owner, Volumenzeit",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
  },
  {
    content: "Working with Orbix was a pleasure from start to finish. They turned our complex requirements into an elegant, performant solution.",
    author: "Layla Bhardwaj",
    role: "Director, CloudScale",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
  },
];

const row1 = testimonials.slice(0, 4);
const row2 = testimonials.slice(4, 8);

const TestimonialCard = ({ t }: { t: typeof testimonials[0] }) => (
  <div className="w-[340px] bg-card border border-border rounded-2xl p-7 relative group hover:border-primary/30 transition-all duration-300">
    <Quote className="w-9 h-9 text-primary/20 absolute top-6 right-6 group-hover:text-primary/40 transition-colors" />
    <p className="text-foreground/85 leading-relaxed mb-6 text-sm italic pr-6">
      "{t.content}"
    </p>
    <div className="flex items-center gap-3">
      <img
        src={t.avatar}
        alt={t.author}
        className="w-11 h-11 rounded-full object-cover ring-2 ring-border group-hover:ring-primary/30 transition-all"
      />
      <div>
        <p className="font-semibold text-foreground text-sm">{t.author}</p>
        <p className="text-xs text-muted-foreground">{t.role}</p>
      </div>
    </div>
  </div>
);

const row1Items = row1.map((t) => ({
  node: <TestimonialCard t={t} />,
  title: t.author,
}));

const row2Items = row2.map((t) => ({
  node: <TestimonialCard t={t} />,
  title: t.author,
}));

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 gradient-subtle overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <ScrollReveal animation="blur-in" className="text-center max-w-2xl mx-auto">
          <BlurText
            text="What Our Clients Say"
            className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4"
            as="h2"
          />
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it — hear from the teams we've helped
          </p>
        </ScrollReveal>
      </div>

      <div className="flex flex-col gap-5">
        <LogoLoop
          logos={row1Items}
          speed={80}
          direction="left"
          gap={24}
          pauseOnHover
          fadeOut
          fadeOutColor="hsl(var(--background))"
          ariaLabel="Client testimonials row 1"
        />
        <LogoLoop
          logos={row2Items}
          speed={80}
          direction="right"
          gap={24}
          pauseOnHover
          fadeOut
          fadeOutColor="hsl(var(--background))"
          ariaLabel="Client testimonials row 2"
        />
      </div>
    </section>
  );
};

export default Testimonials;
