"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Sparkles } from "lucide-react";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

const CLIENT_EDITIONS = [
  {
    plate: "Edition 01",
    category: "Business & Brand Websites",
    note: "Reserved for verified reflections from founders, studios, and independent businesses.",
  },
  {
    plate: "Edition 02",
    category: "Personal & Portfolio Sites",
    note: "Reserved for stories from creators, professionals, and individuals launching personal spaces.",
  },
  {
    plate: "Edition 03",
    category: "Events & Celebrations",
    note: "Reserved for hosts and couples sharing how their guests experienced their digital invitations.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-ivory-soft border-y border-charcoal/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Client Reflections"
            heading="Honest Words, Reserved for Real Collaborations."
            description="We never publish invented quotes or fabricated names. As client websites launch, genuine feedback from our collaborators will appear right here."
          />

          <Reveal delay={0.1}>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-burgundy/30 bg-ivory px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
            >
              <span>Commission Your Website</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {CLIENT_EDITIONS.map((slot, idx) => (
            <motion.div
              key={slot.plate}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-dusty-rose/45 bg-ivory/80 p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-semibold">
                    {slot.plate}
                  </span>
                  <Quote
                    className="w-5 h-5 text-soft-rose"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-serif italic text-xl sm:text-2xl text-charcoal/80 leading-snug">
                  &ldquo;Space held for genuine client feedback upon project launch.&rdquo;
                </p>

                <p className="mt-4 text-sm text-charcoal-muted leading-relaxed">
                  {slot.note}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-charcoal/10 flex items-center justify-between text-xs text-charcoal-muted">
                <span>{slot.category}</span>
                <span className="inline-flex items-center gap-1 text-burgundy font-medium">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Awaiting Story
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
