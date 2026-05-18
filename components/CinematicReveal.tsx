"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CinematicRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  duration?: number;
}

export function CinematicReveal({ children, delay = 0, className = "", duration = 0.8 }: CinematicRevealProps) {
  return (
    <motion.div
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CinematicTextReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          delay: delay,
        }}
      >
        {text}
      </motion.div>
    </div>
  );
}

export function ClipPathReveal({ children, delay = 0, className = "" }: CinematicRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 1,
        ease: [0.77, 0, 0.18, 1],
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
