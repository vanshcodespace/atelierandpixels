"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-70px" }}
      custom={delay}
      variants={fadeUpVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col max-w-2xl ${alignment}`}>
      <div className="inline-flex items-center gap-3 mb-4">
        <span
          className={`h-px w-8 ${light ? "bg-soft-rose/60" : "bg-dusty-rose/60"}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs uppercase tracking-[0.22em] font-semibold ${
            light ? "text-soft-rose" : "text-dusty-rose"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.12] ${
          light ? "text-ivory" : "text-charcoal"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? "text-ivory/80" : "text-charcoal-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
