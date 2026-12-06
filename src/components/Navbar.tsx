"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NAV_LINKS } from "@/data/studio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/90 backdrop-blur-md border-b border-charcoal/10 shadow-[0_6px_30px_-18px_rgba(41,37,31,0.25)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
          <Link
            href="/#home"
            aria-label="Atelier & Pixels Home"
            className="rounded-lg transition-opacity hover:opacity-85"
          >
            <BrandMark />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-sm font-medium text-charcoal/85 hover:text-burgundy transition-colors py-1"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-burgundy transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-ivory shadow-[0_10px_24px_-10px_rgba(114,13,32,0.55)] transition-all duration-300 hover:bg-burgundy-dark hover:-translate-y-0.5"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-ivory-soft/90 p-2.5 text-charcoal transition-colors hover:border-burgundy/40 hover:text-burgundy"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 lg:hidden bg-ivory pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-charcoal/10 py-4 font-serif text-3xl text-charcoal hover:text-burgundy transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-dusty-rose" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-dusty-rose font-semibold">
                Every idea deserves its own website.
              </p>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-4 text-base font-medium text-ivory shadow-lg transition-colors hover:bg-burgundy-dark"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
