"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/studio";
import { EDITORIAL_EASE, SectionHeader } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-28 bg-ivory-soft border-b border-charcoal/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-14 sm:mb-16">
          <SectionHeader
            align="center"
            eyebrow="How It Works"
            heading="From First Spark to Live Launch."
            description="A calm, collaborative four-step journey designed to keep the creative process effortless and transparent."
          />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {/* Connecting architectural line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-dusty-rose/35"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="relative flex flex-col rounded-2xl border border-charcoal/12 bg-ivory p-7 transition-all duration-300 hover:-translate-y-1 hover:border-burgundy/35 hover:shadow-[0_20px_40px_-24px_rgba(41,37,31,0.25)]"
            >
              <div className="relative z-10 mb-6 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-ivory font-serif text-lg italic shadow-sm">
                  {item.step}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-dusty-rose font-semibold">
                  Step {item.step}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-medium text-charcoal leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
