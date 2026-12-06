"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Layers,
} from "lucide-react";
import {
  CONCEPT_PROJECTS,
  LIVE_PROJECTS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from "@/data/studio";
import { ConceptPreviewArt } from "./ConceptPreviewArt";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

interface PortfolioSectionProps {
  onSelectProjectType?: (websiteType: string) => void;
}

export function PortfolioSection({
  onSelectProjectType,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");

  const filteredConcepts =
    selectedCategory === "All"
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCommissionClick = (websiteType?: string) => {
    if (websiteType && onSelectProjectType) {
      onSelectProjectType(websiteType);
    }
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="work" className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Featured Live Portfolio Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Featured Portfolio"
            heading="Selected Works. Made With Creativity."
            description="Every project tells a different story. Explore some of the digital experiences we've crafted."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-burgundy/25 bg-ivory-soft px-4 py-2 text-xs font-medium text-charcoal">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-burgundy animate-pulse"
              />
              <span>Deployed Live Websites</span>
            </div>
          </Reveal>
        </div>

        {/* Featured Live Projects Grid (adapts cleanly for 1 or multiple live projects) */}
        <div
          className={
            LIVE_PROJECTS.length === 1
              ? "grid grid-cols-1"
              : "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9"
          }
        >
          {LIVE_PROJECTS.map((project, idx) => {
            const isSingle = LIVE_PROJECTS.length === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className={`group rounded-3xl border border-charcoal/14 bg-ivory-soft overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-burgundy/40 hover:shadow-[0_28px_60px_-26px_rgba(114,13,32,0.28)] ${
                  isSingle
                    ? "grid grid-cols-1 lg:grid-cols-12"
                    : "flex flex-col justify-between"
                }`}
              >
                {/* Large Browser-Framed Real Website Screenshot */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Explore live website: ${project.title}`}
                  className={`block p-4 sm:p-5 bg-ivory-dark/65 ${
                    isSingle
                      ? "lg:col-span-7 border-b lg:border-b-0 lg:border-r border-charcoal/10 flex items-center"
                      : "border-b border-charcoal/10"
                  }`}
                >
                  <div className="w-full rounded-2xl overflow-hidden border border-charcoal/15 bg-charcoal shadow-md">
                    {/* Browser Chrome */}
                    <div className="flex items-center justify-between gap-3 bg-ivory px-3.5 py-2.5 border-b border-charcoal/10">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-burgundy/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-dusty-rose/65" />
                        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/20" />
                      </div>
                      <span className="rounded-full bg-ivory-soft border border-charcoal/10 px-3 py-0.5 text-[10px] font-medium text-charcoal-muted truncate max-w-[220px]">
                        {project.domainLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] font-semibold text-burgundy">
                        Live
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Screenshot Viewport */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.screenshot}
                        alt={project.screenshotAlt}
                        fill
                        sizes={
                          isSingle
                            ? "(max-width: 1024px) 100vw, 58vw"
                            : "(max-width: 1024px) 100vw, 50vw"
                        }
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        priority={idx < 2}
                      />
                    </div>
                  </div>
                </a>

                {/* Project Details & Action Footer */}
                <div
                  className={`flex flex-col justify-between ${
                    isSingle ? "lg:col-span-5" : "flex-1"
                  }`}
                >
                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full border border-dusty-rose/35 bg-burgundy/6 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] font-semibold text-burgundy">
                        {project.category}
                      </span>
                      <span className="font-serif italic text-xl text-dusty-rose">
                        Project {project.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-3xl sm:text-[34px] font-medium text-charcoal tracking-tight leading-tight">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.features && project.features.length > 0 && (
                      <div className="pt-2 border-t border-charcoal/10">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-dusty-rose font-semibold mb-3">
                          Crafted Highlights
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/90"
                            >
                              <Check
                                className="w-4 h-4 mt-0.5 shrink-0 text-burgundy"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 sm:px-8 py-5 border-t border-charcoal/10 bg-ivory/70 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-6 py-3 text-xs sm:text-sm font-medium text-ivory shadow-[0_12px_26px_-10px_rgba(114,13,32,0.5)] transition-all duration-300 hover:bg-burgundy-dark hover:-translate-y-0.5"
                    >
                      <span>Explore Live Website</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCommissionClick(project.inquiryType)}
                      className="text-xs uppercase tracking-[0.15em] font-semibold text-charcoal-muted hover:text-burgundy transition-colors"
                    >
                      Request Similar →
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* "Want Something Similar?" CTA Strip */}
        <Reveal delay={0.12} className="mt-10">
          <div className="rounded-2xl border border-dusty-rose/35 bg-ivory-soft px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="font-serif text-2xl sm:text-[26px] text-charcoal">
                Want Something Similar?
              </p>
              <p className="text-sm text-charcoal-muted">
                Whether it&apos;s an interactive invitation, a birthday keepsake,
                a business flagship, or a custom web idea—we tailor every detail.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleCommissionClick("Custom Website / Unique Idea")}
                className="inline-flex items-center gap-2 rounded-full border border-burgundy px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
              >
                <span>Enquire About a Custom Build</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Studio Concept Showcase (Business, Personal, Events & More) */}
        <div className="mt-20 pt-16 border-t border-charcoal/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-dusty-rose font-semibold">
                <Layers className="w-3.5 h-3.5 text-burgundy" aria-hidden="true" />
                <span>Interactive Studio Concepts</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                A Glimpse Across All Disciplines
              </h3>
              <p className="text-sm sm:text-base text-charcoal-muted">
                Explore interactive demo experiences across business websites,
                personal portfolios, curated events, and celebrations. Labelled as{" "}
                <strong className="font-semibold text-charcoal">
                  Concept Projects
                </strong>{" "}
                until replaced with client launches.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter concept projects by category"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-ivory"
                        : "text-charcoal-muted hover:text-charcoal bg-ivory-soft border border-charcoal/10"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-burgundy"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredConcepts.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-charcoal/12 bg-ivory-soft overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-burgundy/35 hover:shadow-[0_24px_48px_-24px_rgba(41,37,31,0.28)]"
                >
                  <div>
                    <Link
                      href={`/demos/${project.slug}`}
                      aria-label={`View live demo for ${project.title}`}
                      className="block relative border-b border-charcoal/10 bg-ivory-dark/60 p-3 sm:p-4"
                    >
                      <div className="rounded-xl overflow-hidden border border-charcoal/15 shadow-sm transition-transform duration-500 group-hover:scale-[1.015]">
                        <div className="flex items-center justify-between bg-ivory px-3 py-2 border-b border-charcoal/10">
                          <div className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-burgundy/75" />
                            <span className="h-2 w-2 rounded-full bg-dusty-rose/60" />
                            <span className="h-2 w-2 rounded-full bg-charcoal/20" />
                          </div>
                          <span className="rounded-full bg-burgundy/10 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.16em] font-semibold text-burgundy">
                            {project.label}
                          </span>
                        </div>
                        <div className="aspect-[16/11] w-full">
                          <ConceptPreviewArt project={project} />
                        </div>
                      </div>
                    </Link>

                    <div className="p-6 pb-4">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-dusty-rose">
                          {project.category}
                        </span>
                        <span className="text-[11px] text-charcoal-muted">
                          {project.year}
                        </span>
                      </div>

                      <h4 className="font-serif text-2xl font-medium text-charcoal leading-snug group-hover:text-burgundy transition-colors">
                        <Link href={`/demos/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h4>
                      <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-charcoal/10 bg-ivory px-2.5 py-1 text-[11px] text-charcoal/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-charcoal/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {project.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-charcoal/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <Link
                      href={`/demos/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-burgundy hover:text-burgundy-dark transition-colors"
                    >
                      <span>View Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Portfolio Call To Action */}
        <Reveal delay={0.12} className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-burgundy/20 bg-ivory-soft px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_-30px_rgba(41,37,31,0.2)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-soft-rose/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-dusty-rose/15 blur-2xl"
            />

            <div className="relative max-w-2xl mx-auto space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-dusty-rose font-semibold">
                Ready When You Are
              </p>
              <h3 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal leading-[1.1]">
                Your Idea Could Be Our Next{" "}
                <span className="italic text-burgundy">Favourite Project.</span>
              </h3>
              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                Have something in mind? Let&apos;s create a website that&apos;s
                uniquely yours.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleCommissionClick()}
                  className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-sm sm:text-[15px] font-medium text-ivory shadow-[0_14px_30px_-10px_rgba(114,13,32,0.55)] transition-all duration-300 hover:bg-burgundy-dark hover:-translate-y-0.5"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
