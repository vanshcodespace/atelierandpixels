"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Heart,
  Layers,
  Sparkles,
  User,
} from "lucide-react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface ShowcaseSlide {
  id: string;
  label: string;
  domain: string;
  category: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  demoSlug: string;
  icon: React.ReactNode;
  metrics: string[];
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "business",
    label: "Business",
    domain: "maisonsolenne.studio",
    category: "Brand Flagship",
    title: "Maison Solenne",
    subtitle: "Architectural Ceramics & Bespoke Interiors",
    accentBg: "bg-burgundy",
    accentText: "text-ivory",
    demoSlug: "maison-solenne-atelier",
    icon: <Compass className="w-3.5 h-3.5" aria-hidden="true" />,
    metrics: ["Editorial Catalog", "Private Commissions", "Lead Capture"],
  },
  {
    id: "personal",
    label: "Personal",
    domain: "nadiakhoury.com",
    category: "Director Portfolio",
    title: "Nadia Khoury",
    subtitle: "Visual Direction, Monograph & Selected Works",
    accentBg: "bg-charcoal",
    accentText: "text-ivory",
    demoSlug: "nadia-khoury-portfolio",
    icon: <User className="w-3.5 h-3.5" aria-hidden="true" />,
    metrics: ["Works Index", "Curriculum Vitae", "Studio Booking"],
  },
  {
    id: "events",
    label: "Events",
    domain: "nocturnesalon.co",
    category: "Curated Gathering",
    title: "Nocturne Salon",
    subtitle: "An Evening of Objects, Type & Conversation",
    accentBg: "bg-dusty-rose",
    accentText: "text-ivory",
    demoSlug: "nocturne-design-salon",
    icon: <Calendar className="w-3.5 h-3.5" aria-hidden="true" />,
    metrics: ["80-Seat RSVP", "Speaker Agenda", "Hospitality Guide"],
  },
  {
    id: "wedding",
    label: "Wedding",
    domain: "elenaandjulian.love",
    category: "Celebration Suite",
    title: "Elena & Julian",
    subtitle: "Three Days in Val d’Orcia — Autumn 2026",
    accentBg: "bg-burgundy-dark",
    accentText: "text-ivory",
    demoSlug: "elena-and-julian-tuscany",
    icon: <Heart className="w-3.5 h-3.5" aria-hidden="true" />,
    metrics: ["Digital Invite", "Live Countdown", "Interactive RSVP"],
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden editorial-grain"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-soft-rose/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[360px] w-[360px] rounded-full bg-dusty-rose/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-dusty-rose/35 bg-ivory-soft/90 px-4 py-1.5 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-burgundy" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-burgundy">
                Atelier &amp; Pixels · Creative Web Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-serif text-[42px] sm:text-5xl lg:text-[62px] font-medium leading-[1.06] text-charcoal"
            >
              Your Ideas Deserve{" "}
              <span className="italic text-burgundy font-normal">
                More Than Just
              </span>{" "}
              a Website.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg text-charcoal-muted leading-relaxed max-w-xl"
            >
              We create beautiful, interactive and thoughtfully crafted websites
              that turn your ideas into unforgettable digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/#work"
                className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-7 py-3.5 text-sm sm:text-[15px] font-medium text-ivory shadow-[0_14px_30px_-10px_rgba(114,13,32,0.55)] transition-all duration-300 hover:bg-burgundy-dark hover:-translate-y-0.5"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-charcoal/25 bg-ivory-soft/80 px-7 py-3.5 text-sm sm:text-[15px] font-medium text-charcoal transition-all duration-300 hover:border-burgundy hover:text-burgundy hover:-translate-y-0.5"
              >
                <span>Let&apos;s Create Something</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Breadth strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="pt-5 border-t border-charcoal/10"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-semibold mb-2.5">
                Every idea deserves its own website
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-charcoal-muted">
                <span>Business Flagships</span>
                <span aria-hidden="true" className="text-soft-rose">•</span>
                <span>Personal Portfolios</span>
                <span aria-hidden="true" className="text-soft-rose">•</span>
                <span>Event Hubs</span>
                <span aria-hidden="true" className="text-soft-rose">•</span>
                <span>Weddings &amp; Birthdays</span>
                <span aria-hidden="true" className="text-soft-rose">•</span>
                <span>Custom Builds</span>
              </div>
            </motion.div>
          </div>

          {/* Right layered browser-window showcase */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl">
              {/* Back layered browser window 2 */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 -right-4 w-[86%] h-[82%] rounded-2xl border border-charcoal/10 bg-ivory-dark/90 shadow-sm rotate-[2.2deg]"
              >
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-charcoal/8">
                  <span className="h-2 w-2 rounded-full bg-soft-rose" />
                  <span className="h-2 w-2 rounded-full bg-dusty-rose/40" />
                  <span className="h-2 w-2 rounded-full bg-charcoal/20" />
                </div>
              </motion.div>

              {/* Back layered browser window 1 */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -left-4 w-[88%] h-[82%] rounded-2xl border border-dusty-rose/25 bg-soft-rose/30 -rotate-[1.8deg]"
              />

              {/* Front active interactive browser window */}
              <div className="relative rounded-2xl border border-charcoal/15 bg-ivory-soft shadow-[0_28px_60px_-24px_rgba(41,37,31,0.3)] overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-charcoal/10 bg-ivory px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-burgundy/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-dusty-rose/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-charcoal/25" />
                  </div>
                  <div className="flex-1 max-w-[230px] rounded-full bg-ivory-soft border border-charcoal/10 px-3 py-1 text-center text-[11px] font-medium text-charcoal-muted truncate">
                    {active.domain}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] text-dusty-rose font-semibold">
                    <Layers className="w-3 h-3" aria-hidden="true" />
                    Concept
                  </span>
                </div>

                {/* Browser Viewport Content */}
                <div className="p-5 sm:p-7 min-h-[340px] sm:min-h-[370px] flex flex-col justify-between bg-ivory-soft">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="space-y-5"
                    >
                      {/* Top mini header inside concept browser */}
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-charcoal-muted">
                        <span className="inline-flex items-center gap-1.5 text-burgundy font-semibold">
                          {active.icon}
                          {active.category}
                        </span>
                        <span>Edition 2026</span>
                      </div>

                      {/* Framed editorial preview card */}
                      <div
                        className={`rounded-xl p-6 sm:p-7 ${active.accentBg} ${active.accentText} relative overflow-hidden`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute right-0 top-0 h-32 w-32 rounded-full bg-ivory/10 -translate-y-1/2 translate-x-1/3"
                        />
                        <p className="text-[10px] uppercase tracking-[0.24em] text-soft-rose mb-2">
                          Custom Digital Experience
                        </p>
                        <h2 className="font-serif text-3xl sm:text-[34px] leading-tight font-medium">
                          {active.title}
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-ivory/80 max-w-sm">
                          {active.subtitle}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {active.metrics.map((m) => (
                            <span
                              key={m}
                              className="rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1 text-[11px] text-ivory/95"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Mini layout wireframe detail row */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-lg border border-charcoal/10 bg-ivory p-3">
                          <div className="h-1.5 w-8 rounded-full bg-burgundy/70 mb-2" />
                          <div className="h-2 w-full rounded bg-charcoal/10 mb-1.5" />
                          <div className="h-2 w-2/3 rounded bg-charcoal/10" />
                        </div>
                        <div className="rounded-lg border border-charcoal/10 bg-ivory p-3">
                          <div className="h-1.5 w-8 rounded-full bg-dusty-rose/80 mb-2" />
                          <div className="h-2 w-full rounded bg-charcoal/10 mb-1.5" />
                          <div className="h-2 w-3/4 rounded bg-charcoal/10" />
                        </div>
                        <Link
                          href={`/demos/${active.demoSlug}`}
                          className="group rounded-lg border border-burgundy/25 bg-burgundy/5 p-3 flex flex-col justify-between transition-colors hover:bg-burgundy hover:text-ivory"
                        >
                          <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-burgundy group-hover:text-soft-rose">
                            Live Demo
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium mt-1">
                            Open
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Interactive switcher pills */}
                  <div className="pt-5 mt-5 border-t border-charcoal/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Showcase website types">
                      {SHOWCASE_SLIDES.map((slide, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveIndex(idx)}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                              isActive
                                ? "bg-burgundy text-ivory shadow-xs"
                                : "bg-ivory text-charcoal-muted hover:text-charcoal border border-charcoal/10"
                            }`}
                          >
                            {slide.label}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[11px] text-charcoal-muted">
                      Responsive · Interactive
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile preview floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="hidden md:flex absolute -bottom-6 -right-5 w-36 rounded-2xl border border-charcoal/15 bg-ivory p-2.5 shadow-xl flex-col gap-2"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="h-1 w-6 rounded-full bg-charcoal/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
                <div className="rounded-xl bg-burgundy/90 p-2.5 text-ivory">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-soft-rose">
                    Mobile First
                  </p>
                  <p className="font-serif text-sm leading-tight mt-0.5">
                    Crafted for every screen
                  </p>
                </div>
                <div className="space-y-1 px-0.5">
                  <div className="h-1.5 w-full rounded bg-charcoal/10" />
                  <div className="h-1.5 w-4/5 rounded bg-charcoal/10" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
