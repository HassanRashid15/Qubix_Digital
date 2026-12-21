'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RotatingTextProps {
  words: string[];
  className?: string;
  textClassName?: string;
  interval?: number;
}

export function RotatingText({ words, className = "", textClassName = "", interval = 2500 }: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <motion.span
      layout
      className={`relative inline-flex overflow-hidden py-1 ${className}`}
      transition={{ layout: { duration: 0.3, ease: [0.25, 0.4, 0.25, 1] } }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          layout
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
          className={`block whitespace-nowrap leading-[1.15] ${textClassName}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
