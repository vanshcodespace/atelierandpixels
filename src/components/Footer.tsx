import React from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { BRAND, NAV_LINKS, SERVICES } from "@/data/studio";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory border-t border-soft-rose/15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-ivory/10">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/#home" className="inline-block">
              <BrandMark inverted />
            </Link>
            <p className="font-serif italic text-2xl text-soft-rose">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="text-sm text-ivory/70 max-w-sm leading-relaxed">
              A boutique creative web design studio crafting bespoke digital spaces
              for brands, personal portfolios, celebrations, events, and original ideas.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-ivory transition-colors hover:bg-dusty-rose"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2 text-xs font-medium text-ivory/90 transition-colors hover:border-soft-rose hover:text-soft-rose"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-soft-rose font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 hover:text-ivory transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-soft-rose font-semibold">
              What We Craft
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/#services`}
                    className="text-ivory/75 hover:text-ivory transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-soft-rose font-semibold">
              Studio Desk
            </h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2 hover:text-soft-rose transition-colors break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-dusty-rose" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-soft-rose transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-dusty-rose" aria-hidden="true" />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-[0.16em] text-soft-rose hover:text-ivory transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>© 2026 Atelier &amp; Pixels. All rights reserved.</p>
          <p>{BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}
