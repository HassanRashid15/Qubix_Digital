import { motion } from "framer-motion";

interface AuroraBackgroundProps {
  className?: string;
  children?: React.ReactNode;
}

export function AuroraBackground({ className = "", children }: AuroraBackgroundProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Clip only the aurora layers so headline text/descenders are not cut off */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -20%, hsl(4 90% 56% / 0.16) 0%, transparent 70%)",
          }}
          animate={{
            background: [
              "radial-gradient(ellipse 80% 60% at 50% -20%, hsl(4 90% 56% / 0.16) 0%, transparent 70%)",
              "radial-gradient(ellipse 80% 60% at 60% -10%, hsl(26 100% 55% / 0.14) 0%, transparent 70%)",
              "radial-gradient(ellipse 80% 60% at 40% -15%, hsl(2 99% 58% / 0.12) 0%, transparent 70%)",
              "radial-gradient(ellipse 80% 60% at 50% -20%, hsl(4 90% 56% / 0.16) 0%, transparent 70%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.06] dark:opacity-[0.14] blur-[80px]"
          style={{ background: "hsl(4 90% 56%)" }}
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04] dark:opacity-[0.12] blur-[80px]"
          style={{ background: "hsl(26 100% 55%)" }}
          animate={{
            x: [0, -50, 40, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.9, 1.05, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.03] dark:opacity-[0.08] blur-[60px]"
          style={{ background: "hsl(2 99% 58%)" }}
          animate={{
            scale: [1, 1.2, 0.9, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>
      {children}
    </div>
  );
}
