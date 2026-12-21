

'use client';

import { useState, useEffect } from 'react';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'Orbix_announcement_dismissed_v2';

const AnnouncementBar = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) setVisible(true);
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem(STORAGE_KEY, '1');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="overflow-hidden relative z-50"
        >
          <div className="relative flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />

            <span className="hidden sm:inline-flex items-center gap-1.5 bg-primary-foreground/15 border border-primary-foreground/20 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider shrink-0">
              <Sparkles className="w-3 h-3" />
              New
            </span>

            <p className="text-center leading-snug">
              🚀 Now offering{' '}
              <span className="font-bold underline underline-offset-2 decoration-primary-foreground/50">
                AI integration services
              </span>{' '}
              — Ship smarter, faster.
            </p>

            <Link
              href="/contact"
              onClick={dismiss}
              className="hidden sm:inline-flex items-center gap-1 shrink-0 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/20 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
            >
              Book a free call
              <ArrowRight className="w-3 h-3" />
            </Link>

            <button
              onClick={dismiss}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-primary-foreground/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementBar;
