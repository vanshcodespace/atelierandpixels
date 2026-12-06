import React from "react";
import type { ConceptProject } from "@/data/studio";

export function ConceptPreviewArt({ project }: { project: ConceptProject }) {
  switch (project.slug) {
    case "maison-solenne-atelier":
      return (
        <div className="relative h-full w-full bg-[#FAF6F1] p-4 sm:p-5 flex flex-col justify-between text-charcoal select-none">
          {/* Mini site nav */}
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-charcoal/70 border-b border-charcoal/10 pb-2">
            <span className="font-serif text-xs tracking-normal font-semibold text-charcoal">
              Maison Solenne
            </span>
            <div className="flex gap-3">
              <span>Objects</span>
              <span>Spaces</span>
              <span className="text-burgundy font-semibold">Trade</span>
            </div>
          </div>

          {/* Editorial split */}
          <div className="grid grid-cols-12 gap-3 my-auto py-3 items-center">
            <div className="col-span-7 space-y-2">
              <p className="text-[8px] uppercase tracking-[0.22em] text-dusty-rose font-semibold">
                Autumn Monograph
              </p>
              <p className="font-serif text-xl sm:text-2xl leading-[1.08] text-charcoal">
                Sculpted Stone &amp;{" "}
                <span className="italic text-burgundy">Warm Earth</span>
              </p>
              <div className="inline-block rounded-full bg-burgundy px-2.5 py-1 text-[8px] uppercase tracking-[0.14em] text-ivory">
                Explore Collection
              </div>
            </div>
            <div className="col-span-5 aspect-[4/5] rounded-lg bg-burgundy p-2.5 flex flex-col justify-end relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-3 bottom-7 rounded-t-full border border-soft-rose/40 bg-ivory/10"
              />
              <span className="relative text-[8px] uppercase tracking-[0.15em] text-soft-rose">
                Vessel No. 04
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-charcoal-muted border-t border-charcoal/10 pt-2">
            <span>Travertine · Ceramic · Linen</span>
            <span>Paris &amp; Milan</span>
          </div>
        </div>
      );

    case "elena-and-julian-tuscany":
      return (
        <div className="relative h-full w-full bg-[#F5EFE8] p-4 sm:p-5 flex flex-col justify-between text-charcoal select-none">
          <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.22em] text-dusty-rose">
            <span>19 · 09 · 2026</span>
            <span>Val d&apos;Orcia, Italy</span>
          </div>

          <div className="my-auto py-3 text-center space-y-2.5">
            <div className="mx-auto w-24 h-24 rounded-t-full border border-burgundy/30 bg-ivory-soft flex flex-col items-center justify-center shadow-xs">
              <span className="font-serif italic text-xl text-burgundy">E &amp; J</span>
              <span className="text-[7px] uppercase tracking-[0.22em] text-charcoal-muted mt-0.5">
                Tuscany
              </span>
            </div>
            <p className="font-serif text-lg sm:text-xl leading-tight">
              Elena Moretti <span className="italic text-dusty-rose">&amp;</span> Julian Vance
            </p>
            <div className="flex justify-center gap-2 text-[8px] uppercase tracking-[0.16em]">
              <span className="rounded-full bg-burgundy text-ivory px-2.5 py-0.5">
                RSVP
              </span>
              <span className="rounded-full border border-charcoal/20 px-2.5 py-0.5">
                Schedule
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-4 text-[8px] uppercase tracking-[0.16em] text-charcoal-muted border-t border-charcoal/10 pt-2">
            <span>102 Days</span>
            <span>·</span>
            <span>Three-Day Itinerary</span>
          </div>
        </div>
      );

    case "nadia-khoury-portfolio":
      return (
        <div className="relative h-full w-full bg-[#29251F] p-4 sm:p-5 flex flex-col justify-between text-ivory select-none">
          <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-soft-rose/80">
            <span>Nadia Khoury</span>
            <span>Index · CV · Contact</span>
          </div>

          <div className="my-auto py-3 space-y-3">
            <p className="font-serif text-xl sm:text-2xl leading-[1.1] text-ivory">
              Visual Direction for{" "}
              <span className="italic text-soft-rose">Culture &amp; Print</span>.
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-[4/3] rounded bg-ivory/10 border border-ivory/15 p-2 flex items-end">
                <span className="text-[7px] text-soft-rose">01 Monograph</span>
              </div>
              <div className="aspect-[4/3] rounded bg-burgundy/80 border border-soft-rose/25 p-2 flex items-end">
                <span className="text-[7px] text-ivory">02 Exhibition</span>
              </div>
              <div className="aspect-[4/3] rounded bg-ivory/10 border border-ivory/15 p-2 flex items-end">
                <span className="text-[7px] text-soft-rose">03 Film Still</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-ivory/60 border-t border-ivory/10 pt-2">
            <span>Selected Works 2021–2026</span>
            <span className="text-soft-rose">Available Q3</span>
          </div>
        </div>
      );

    case "nocturne-design-salon":
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#29251F] via-[#3A1920] to-[#720D20] p-4 sm:p-5 flex flex-col justify-between text-ivory select-none">
          <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.22em] text-soft-rose">
            <span>Nocturne Salon</span>
            <span>Oct 24 · 7:30 PM</span>
          </div>

          <div className="my-auto py-3 space-y-2.5">
            <span className="inline-block rounded-full border border-soft-rose/35 px-2.5 py-0.5 text-[8px] uppercase tracking-[0.18em] text-soft-rose">
              80 Seats Only
            </span>
            <p className="font-serif text-xl sm:text-2xl leading-tight">
              An Evening of{" "}
              <span className="italic text-soft-rose">Architecture, Type</span>{" "}
              &amp; Sound
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="rounded-full bg-ivory text-charcoal px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.14em]">
                Reserve Seat
              </span>
              <span className="text-[8px] text-ivory/75">
                4 Speakers · Candlelit Courtyard
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-ivory/65 border-t border-ivory/15 pt-2">
            <span>Gallery District · Studio Hall</span>
            <span>Invitation &amp; Pass</span>
          </div>
        </div>
      );

    case "thirty-years-of-maya":
    default:
      return (
        <div className="relative h-full w-full bg-[#FAF6F1] p-4 sm:p-5 flex flex-col justify-between text-charcoal select-none">
          <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-dusty-rose">
            <span>A Keepsake Edition</span>
            <span>♫ Ambient Audio</span>
          </div>

          <div className="my-auto py-3 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <p className="font-serif italic text-xs text-burgundy">
                Chapter Thirty
              </p>
              <p className="font-serif text-xl sm:text-2xl leading-tight">
                Thirty Years of{" "}
                <span className="italic text-burgundy">Maya</span>
              </p>
              <p className="text-[9px] text-charcoal-muted leading-snug">
                Collected photographs, Polaroid stories &amp; birthday wishes from
                every city she has called home.
              </p>
            </div>
            <div className="col-span-5 space-y-1.5">
              <div className="rounded-lg bg-soft-rose/45 border border-dusty-rose/30 p-2 text-[8px]">
                <span className="block font-serif italic text-burgundy">
                  &ldquo;To late-night tea...&rdquo;
                </span>
              </div>
              <div className="rounded-lg bg-burgundy text-ivory p-2 text-[8px]">
                <span className="block">18 Memory Notes</span>
                <span className="text-soft-rose">Leave a Wish →</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-charcoal-muted border-t border-charcoal/10 pt-2">
            <span>Photo Chapters</span>
            <span>Interactive Guestbook</span>
          </div>
        </div>
      );
  }
}
