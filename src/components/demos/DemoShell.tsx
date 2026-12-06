"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import type { ConceptProject } from "@/data/studio";

interface DemoShellProps {
  project: ConceptProject;
  children: React.ReactNode;
}

export function DemoShell({ project, children }: DemoShellProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="min-h-screen bg-charcoal text-ivory flex flex-col">
      {/* Studio Preview Top Bar */}
      <header className="sticky top-0 z-50 border-b border-ivory/10 bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3.5 py-1.5 text-xs font-medium text-ivory hover:border-soft-rose hover:text-soft-rose transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Studio</span>
            </Link>
            <div className="hidden md:flex items-center gap-2.5">
              <span className="rounded-full bg-burgundy px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] font-semibold text-soft-rose">
                {project.label}
              </span>
              <span className="text-xs text-ivory/75 truncate max-w-[280px]">
                {project.title}
              </span>
            </div>
          </div>

          {/* Viewport Switcher */}
          <div className="hidden sm:flex items-center gap-1 rounded-full border border-ivory/15 bg-ivory/5 p-1">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-pressed={viewport === "desktop"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                viewport === "desktop"
                  ? "bg-ivory text-charcoal"
                  : "text-ivory/70 hover:text-ivory"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-pressed={viewport === "mobile"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                viewport === "mobile"
                  ? "bg-ivory text-charcoal"
                  : "text-ivory/70 hover:text-ivory"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-1.5 text-xs font-medium text-ivory hover:bg-dusty-rose transition-colors"
          >
            <span>Build Similar</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Demo Container */}
      <div className="flex-1 flex justify-center py-0 sm:py-6 px-0 sm:px-6">
        <div
          className={`w-full transition-all duration-500 overflow-hidden bg-ivory text-charcoal ${
            viewport === "mobile"
              ? "max-w-[400px] rounded-3xl border-[6px] border-ivory/15 shadow-2xl my-2"
              : "max-w-7xl sm:rounded-2xl sm:border sm:border-ivory/15 shadow-2xl"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
