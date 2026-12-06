import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] flex items-center justify-center px-5 sm:px-8 pt-28 pb-20 bg-ivory editorial-grain">
      <div className="max-w-xl w-full text-center space-y-6 rounded-3xl border border-charcoal/12 bg-ivory-soft p-8 sm:p-12 shadow-[0_24px_60px_-30px_rgba(41,37,31,0.2)]">
        <p className="text-xs uppercase tracking-[0.24em] text-dusty-rose font-semibold">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-charcoal leading-none">
          An <span className="italic text-burgundy">Unwritten</span> Page.
        </h1>
        <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
          The page you are looking for does not exist or may have moved.
          Return to the studio homepage or share a new website idea with us.
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 text-sm font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
