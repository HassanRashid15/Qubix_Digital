import { motion } from 'framer-motion';
import { TrendingUp, Zap, Users, CheckCircle2 } from 'lucide-react';

const floatingCards = [
  {
    icon: TrendingUp,
    label: 'Revenue Growth',
    value: '+128%',
    sub: 'vs last quarter',
    pos: 'top-8 -left-6 lg:-left-16',
    delay: 1.8,
  },
  {
    icon: Zap,
    label: 'Deploy Time',
    value: '12s',
    sub: 'avg build speed',
    pos: 'top-8 -right-6 lg:-right-16',
    delay: 2.0,
  },
  {
    icon: Users,
    label: 'Active Users',
    value: '2.4M',
    sub: 'across all projects',
    pos: 'bottom-16 -left-6 lg:-left-16',
    delay: 2.2,
  },
  {
    icon: CheckCircle2,
    label: 'Uptime',
    value: '99.9%',
    sub: '12-month average',
    pos: 'bottom-16 -right-6 lg:-right-16',
    delay: 2.4,
  },
];

const HeroVisual = () => {
  return (
    <motion.div
      className="relative w-full max-w-5xl mx-auto mt-16 px-0 lg:px-20"
      initial={{ opacity: 0, y: 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Ambient glow layers */}
      <div className="absolute inset-0 bg-primary/8 rounded-3xl blur-3xl pointer-events-none" />
      <div className="absolute -inset-px bg-gradient-to-b from-primary/20 via-transparent to-transparent rounded-3xl blur-2xl pointer-events-none" />

      {/* Floating stat cards */}
      {floatingCards.map(({ icon: Icon, label, value, sub, pos, delay }) => (
        <motion.div
          key={label}
          className={`absolute ${pos} z-20 hidden lg:flex flex-col gap-1 bg-card/95 backdrop-blur-xl border border-border/60 rounded-2xl px-4 py-3 shadow-lg min-w-[140px]`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">{label}</span>
          </div>
          <p className="text-xl font-bold text-foreground font-display">{value}</p>
          <p className="text-xs text-muted-foreground/70">{sub}</p>
        </motion.div>
      ))}

      {/* Browser window */}
      <div className="relative rounded-2xl border border-border/50 bg-card overflow-hidden shadow-2xl">

        {/* Title bar */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-border/40 bg-card/90">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-primary/80" />
          </div>
          {/* Address bar */}
          <div className="flex-1 max-w-md mx-auto">
            <div className="flex items-center gap-2 bg-muted/60 rounded-lg px-3 py-1.5">
              <div className="w-3 h-3 rounded-full border-2 border-primary/40 flex-shrink-0" />
              <span className="text-xs text-muted-foreground font-mono truncate">
                app.orbix.io/dashboard
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-primary font-mono font-medium">Live</span>
          </div>
        </div>

        {/* Screenshot */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <img
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&q=85"
            alt="Orbix dashboard"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle green tint overlay so it matches the brand */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent pointer-events-none" />
          {/* Bottom fade into page */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
};

export default HeroVisual;
