"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const WORKS = [
  {
    year: "2026",
    title: "Monograph IV: Concrete & Light",
    client: "Kunsthalle Basel Press",
    role: "Editorial Direction & Web Archive",
    note: "A 240-page exhibition catalogue paired with an interactive digital reading room.",
  },
  {
    year: "2025",
    title: "Soraia Botanicals Identity",
    client: "Soraia Studio",
    role: "Art Direction & Packaging",
    note: "Tactile paper systems, botanical typography, and digital lookbook.",
  },
  {
    year: "2024",
    title: "Quiet Hours Film Series",
    client: "Lisbon Architecture Triennale",
    role: "Visual Identity & Motion",
    note: "Title sequences, print posters, and screening schedule microsite.",
  },
];

export function NadiaKhouryDemo() {
  const [tab, setTab] = useState<"works" | "cv">("works");
  const [activeWork, setActiveWork] = useState(0);
  const [booked, setBooked] = useState(false);

  return (
    <div className="bg-[#29251F] text-[#F5EFE8] min-h-full">
      <div className="px-6 sm:px-10 py-5 border-b border-ivory/10 flex items-center justify-between">
        <div>
          <p className="font-serif text-xl">Nadia Khoury</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-soft-rose">
            Concept Project · Personal Portfolio
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("works")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "works"
                ? "bg-ivory text-charcoal"
                : "border border-ivory/20 text-ivory/75"
            }`}
          >
            Selected Works
          </button>
          <button
            type="button"
            onClick={() => setTab("cv")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "cv"
                ? "bg-ivory text-charcoal"
                : "border border-ivory/20 text-ivory/75"
            }`}
          >
            Biography &amp; CV
          </button>
        </div>
      </div>

      <section className="px-6 sm:px-10 py-14 sm:py-18 max-w-5xl mx-auto">
        <p className="text-xs uppercase tracking-[0.22em] text-soft-rose mb-3">
          Visual Director · London &amp; Beirut
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-3xl">
          Shaping visual essays for{" "}
          <span className="italic text-soft-rose">cultural institutions</span>,
          publishing houses, and independent studios.
        </h1>

        {tab === "works" ? (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 divide-y divide-ivory/15 border-y border-ivory/15">
              {WORKS.map((w, idx) => (
                <button
                  key={w.title}
                  type="button"
                  onClick={() => setActiveWork(idx)}
                  className={`w-full text-left py-5 px-3 transition-colors flex items-center justify-between gap-4 ${
                    activeWork === idx ? "bg-ivory/5" : "hover:bg-ivory/[0.03]"
                  }`}
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-soft-rose">
                      {w.year} · {w.client}
                    </span>
                    <p className="font-serif text-2xl mt-1">{w.title}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-soft-rose shrink-0" />
                </button>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-ivory/15 bg-burgundy/80 p-7 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-soft-rose">
                Project Notes
              </span>
              <h2 className="font-serif text-3xl">{WORKS[activeWork].title}</h2>
              <p className="text-xs uppercase tracking-[0.16em] text-ivory/70">
                {WORKS[activeWork].role}
              </p>
              <p className="text-sm text-ivory/85 leading-relaxed">
                {WORKS[activeWork].note}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-7 sm:p-9">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-soft-rose">Practice</h2>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Over nine years directing print monographs, gallery identities,
                and digital reading experiences across Europe and the Middle East.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <h3 className="font-serif text-2xl text-soft-rose">
                Selected Appointments
              </h3>
              <p className="text-ivory/80">
                2024–2026 · Visiting Critic, Editorial Typography
              </p>
              <p className="text-ivory/80">
                2021–2024 · Senior Art Director, Atelier Monocle
              </p>
              <p className="text-ivory/80">
                2018–2021 · Designer, Studio Meridian London
              </p>
            </div>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-ivory/15 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ivory/75">
            Available for Q3/Q4 2026 commissions &amp; advisory.
          </p>
          {booked ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-soft-rose text-charcoal px-5 py-2.5 text-xs font-semibold">
              <Check className="w-4 h-4" />
              Studio Availability Requested (Demo)
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-dusty-rose transition-colors"
            >
              Request Commission Availability
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
