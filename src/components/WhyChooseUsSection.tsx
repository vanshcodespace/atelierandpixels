"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Compass,
  HeartHandshake,
  MessageSquareText,
  Smartphone,
  Wand2,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/studio";
import { EDITORIAL_EASE, SectionHeader } from "./MotionPrimitives";

const ICONS = [
  <Compass key="0" className="w-5 h-5" aria-hidden="true" />,
  <Smartphone key="1" className="w-5 h-5" aria-hidden="true" />,
  <Wand2 key="2" className="w-5 h-5" aria-hidden="true" />,
  <BadgeDollarSign key="3" className="w-5 h-5" aria-hidden="true" />,
  <HeartHandshake key="4" className="w-5 h-5" aria-hidden="true" />,
  <MessageSquareText key="5" className="w-5 h-5" aria-hidden="true" />,
];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28 bg-burgundy text-ivory relative overflow-hidden">
      {/* Subtle architectural circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full border border-soft-rose/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[440px] w-[440px] rounded-full border border-soft-rose/10"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              light
              eyebrow="Why Choose Us"
              heading="Crafted With Intention, Built Around You."
              description="We combine boutique art direction with clean modern engineering—giving personal projects and growing businesses the care usually reserved for major design houses."
            />

            <div className="mt-8 rounded-2xl border border-soft-rose/20 bg-burgundy-dark/60 p-6">
              <p className="font-serif italic text-xl text-soft-rose">
                &ldquo;Every idea deserves its own website.&rdquo;
              </p>
              <p className="mt-2 text-xs text-ivory/75 leading-relaxed">
                Whether you are launching a studio, announcing a milestone, or
                experimenting with an ambitious concept, your site is shaped from
                scratch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-6 sm:p-7 backdrop-blur-xs transition-colors duration-300 hover:bg-ivory/[0.08] hover:border-soft-rose/40"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-soft-rose/15 text-soft-rose">
                    {ICONS[idx]}
                  </span>
                  <span className="font-serif italic text-lg text-soft-rose/70">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-ivory leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-ivory/75 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
