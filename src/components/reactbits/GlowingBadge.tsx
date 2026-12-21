import { motion } from "framer-motion";

interface GlowingBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function GlowingBadge({ children, className = "" }: GlowingBadgeProps) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-full bg-primary/30 blur-md"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm">
        {children}
      </div>
    </div>
  );
}
