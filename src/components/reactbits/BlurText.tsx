'use client';

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
  by?: "word" | "character";
}

export function BlurText({
  text,
  className = "",
  delay = 0,
  duration = 0.5,
  once = true,
  as: Tag = "span",
  by = "word",
}: BlurTextProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as any, { once, margin: "-10% 0px" });

  const parts = by === "word" ? text.split(" ") : text.split("");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: by === "word" ? 0.07 : 0.03,
        delayChildren: delay / 1000,
      },
    },
  };

  const childVariants = {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: by === "word" ? 20 : 8,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration,
      },
    },
  };

  return (
    // @ts-ignore
    <Tag ref={ref} className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ display: "inline" }}
      >
        {parts.map((part, i) => (
          <motion.span
            key={i}
            variants={childVariants}
            style={{ display: "inline-block", whiteSpace: "pre", paddingBottom: "0.08em" }}
          >
            {part}{by === "word" && i < parts.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
