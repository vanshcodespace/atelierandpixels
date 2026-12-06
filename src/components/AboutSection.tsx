"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const PALETTE_SWATCHES = [
  { name: "Deep Blood Burgundy", hex: "#720D20", textLight: true },
  { name: "Dusty Rose", hex: "#A64D5D", textLight: true },
  { name: "Soft Rose", hex: "#D8B5B5", textLight: false },
  { name: "Warm Ivory", hex: "#F5EFE8", textLight: false },
  { name: "Charcoal", hex: "#29251F", textLight: true },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Studio Specimen Card */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl border border-charcoal/12 bg-ivory-soft p-6 sm:p-9 shadow-[0_24px_60px_-30px_rgba(41,37,31,0.22)]">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-4 mb-7">
                <span className="text-[11px] uppercase tracking-[0.22em] text-dusty-rose font-semibold">
                  Studio Specimen · Est. 2026
                </span>
                <span className="font-serif italic text-sm text-charcoal-muted">
                  Atelier &amp; Pixels
                </span>
              </div>

              {/* Typography & Grid Study */}
              <div className="rounded-2xl bg-ivory border border-charcoal/10 p-6 sm:p-8 space-y-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-5xl sm:text-6xl text-burgundy leading-none">
                    Aa
                  </span>
                  <span className="text-right text-xs text-charcoal-muted leading-relaxed max-w-[200px]">
                    Editorial serif expression paired with contemporary sans clarity.
                  </span>
                </div>

                <div className="h-px bg-charcoal/10" />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-dusty-rose font-semibold mb-3">
                    Tactile Colour Language
                  </p>
                  <div className="grid grid-cols-5 gap-2.5">
                    {PALETTE_SWATCHES.map((swatch) => (
                      <div key={swatch.hex} className="space-y-1.5">
                        <div
                          className="h-14 rounded-xl border border-charcoal/15 flex items-end p-1.5"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <span
                            className={`text-[9px] font-mono hidden sm:inline ${
                              swatch.textLight ? "text-ivory/85" : "text-charcoal/80"
                            }`}
                          >
                            {swatch.hex}
                          </span>
                        </div>
                        <p className="text-[10px] text-charcoal-muted leading-tight">
                          {swatch.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div className="rounded-xl border border-charcoal/10 bg-ivory py-3.5 px-2">
                  <p className="font-serif text-2xl text-burgundy">100%</p>
                  <p className="text-[11px] text-charcoal-muted mt-0.5">
                    Custom Built
                  </p>
                </div>
                <div className="rounded-xl border border-charcoal/10 bg-ivory py-3.5 px-2">
                  <p className="font-serif text-2xl text-burgundy">Mobile</p>
                  <p className="text-[11px] text-charcoal-muted mt-0.5">
                    First Craft
                  </p>
                </div>
                <div className="rounded-xl border border-charcoal/10 bg-ivory py-3.5 px-2">
                  <p className="font-serif text-2xl text-burgundy">1 : 1</p>
                  <p className="text-[11px] text-charcoal-muted mt-0.5">
                    Direct Attention
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionHeader
              eyebrow="About The Studio"
              heading="A Little Creativity Goes a Long Way."
            />

            <Reveal delay={0.1} className="space-y-5">
              <p className="text-base sm:text-lg text-charcoal leading-relaxed">
                At Atelier &amp; Pixels, we believe every idea deserves a beautiful
                digital presence. From intimate celebrations to ambitious business
                ideas, we transform concepts into thoughtfully designed websites that
                leave an impression.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                We treat each website like an editorial publication—balancing refined
                typography, generous whitespace, responsive precision, and interactive
                storytelling so your visitors immediately feel the care behind your
                name.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory transition-all hover:bg-burgundy-dark hover:-translate-y-0.5"
                >
                  <span>Collaborate With Us</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-burgundy transition-colors underline underline-offset-4"
                >
                  <span>Explore Concept Works</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
