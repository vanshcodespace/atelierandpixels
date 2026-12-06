"use client";

import React, { useState } from "react";
import { Calendar, Check, MapPin, Ticket } from "lucide-react";

const SPEAKERS = [
  {
    name: "Soren Lindqvist",
    topic: "Slow Architecture in Rapid Cities",
    time: "7:45 PM",
  },
  {
    name: "Meera Kapoor",
    topic: "Letterforms as Cultural Memory",
    time: "8:20 PM",
  },
  {
    name: "Camille Laurent",
    topic: "Designing Intimate Digital Spaces",
    time: "8:55 PM",
  },
];

export function NocturneSalonDemo() {
  const [pass, setPass] = useState<"evening" | "patron">("evening");
  const [guestEmail, setGuestEmail] = useState("");
  const [reserved, setReserved] = useState(false);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestEmail.includes("@")) return;
    setReserved(true);
  };

  return (
    <div className="bg-[#29251F] text-[#F5EFE8] min-h-full">
      <div className="px-6 sm:px-10 py-5 border-b border-ivory/10 flex items-center justify-between text-xs uppercase tracking-[0.2em]">
        <span className="text-soft-rose font-semibold">Nocturne Salon</span>
        <span className="text-ivory/65">Concept Project · Event Website</span>
      </div>

      {/* Atmospheric Hero */}
      <section className="px-6 sm:px-10 py-14 sm:py-20 bg-gradient-to-br from-[#29251F] via-[#401520] to-[#720D20]">
        <div className="max-w-4xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-soft-rose/35 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-soft-rose">
            <Ticket className="w-3.5 h-3.5" />
            80 Seats Only · Autumn Edition
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
            An Evening of{" "}
            <span className="italic text-soft-rose">Architecture, Type</span>{" "}
            &amp; Candlelit Conversation.
          </h1>
          <div className="flex flex-wrap gap-6 text-xs sm:text-sm text-ivory/80 pt-2">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-soft-rose" />
              October 24, 2026 · 7:30 PM
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-soft-rose" />
              The Travertine Hall, Gallery District
            </span>
          </div>
        </div>
      </section>

      {/* Speakers + Registration */}
      <section className="px-6 sm:px-10 py-14 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-serif text-3xl text-soft-rose">Evening Agenda</h2>
          <div className="space-y-3">
            {SPEAKERS.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-xl">{s.topic}</p>
                  <p className="text-xs text-ivory/70 mt-1">{s.name}</p>
                </div>
                <span className="text-xs font-medium text-soft-rose shrink-0">
                  {s.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-soft-rose/25 bg-ivory text-charcoal p-6 sm:p-7 space-y-4">
            <h3 className="font-serif text-2xl">Reserve Your Seat</h3>

            {reserved ? (
              <div className="rounded-xl bg-burgundy/10 border border-burgundy/25 p-5 space-y-2 text-sm">
                <div className="inline-flex items-center gap-2 text-burgundy font-semibold">
                  <Check className="w-4 h-4" />
                  <span>Seat Reserved (Demo)</span>
                </div>
                <p className="text-charcoal-muted">
                  A{" "}
                  <strong>
                    {pass === "evening" ? "Salon Pass" : "Patron Table Seat"}
                  </strong>{" "}
                  confirmation was previewed for {guestEmail}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReserve} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPass("evening")}
                    className={`rounded-xl p-3 text-left border text-xs ${
                      pass === "evening"
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-charcoal/15 bg-ivory-soft"
                    }`}
                  >
                    <span className="block font-semibold">Salon Pass</span>
                    <span className="opacity-80">Talks &amp; Aperitif</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPass("patron")}
                    className={`rounded-xl p-3 text-left border text-xs ${
                      pass === "patron"
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-charcoal/15 bg-ivory-soft"
                    }`}
                  >
                    <span className="block font-semibold">Patron Seat</span>
                    <span className="opacity-80">Includes Print Edition</span>
                  </button>
                </div>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Enter email for guest pass"
                  className="w-full rounded-xl border border-charcoal/15 bg-ivory-soft px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-burgundy py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
                >
                  Confirm Registration
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
