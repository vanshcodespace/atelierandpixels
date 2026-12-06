"use client";

import React, { useState } from "react";
import { Check, Sparkles } from "lucide-react";

const PIECES = [
  {
    id: "vessel-04",
    name: "Vessel No. 04 — Raw Limestone",
    category: "Vessels",
    dimensions: "38cm × 22cm",
    edition: "Edition of 15",
    tone: "bg-[#720D20] text-[#F5EFE8]",
  },
  {
    id: "lamp-02",
    name: "Sconce Aura — Cast Bronze & Linen",
    category: "Lighting",
    dimensions: "44cm × 18cm",
    edition: "Made to Order",
    tone: "bg-[#29251F] text-[#F5EFE8]",
  },
  {
    id: "plinth-01",
    name: "Monolith Side Table — Honed Travertine",
    category: "Tables",
    dimensions: "52cm × 40cm",
    edition: "Bespoke Cut",
    tone: "bg-[#A64D5D] text-[#F5EFE8]",
  },
  {
    id: "amphora-09",
    name: "Fluted Amphora — Smoked Terracotta",
    category: "Vessels",
    dimensions: "46cm × 24cm",
    edition: "Edition of 10",
    tone: "bg-[#D8B5B5] text-[#29251F]",
  },
];

export function MaisonSolenneDemo() {
  const [filter, setFilter] = useState("All");
  const [selectedPiece, setSelectedPiece] = useState<string>(PIECES[0].name);
  const [clientEmail, setClientEmail] = useState("");
  const [sent, setSent] = useState(false);

  const visible =
    filter === "All"
      ? PIECES
      : PIECES.filter((piece) => piece.category === filter);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientEmail.includes("@")) return;
    setSent(true);
  };

  return (
    <div className="bg-[#FAF6F1] text-[#29251F] min-h-full">
      {/* Demo Header */}
      <div className="border-b border-charcoal/10 px-6 sm:px-10 py-5 flex items-center justify-between">
        <div>
          <p className="font-serif text-2xl font-medium">Maison Solenne</p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-dusty-rose">
            Concept Project · Business Flagship
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
          <a href="#solenne-objects" className="hover:text-burgundy">
            Objects
          </a>
          <a href="#solenne-commission" className="hover:text-burgundy">
            Trade Inquiry
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="px-6 sm:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-charcoal/10">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-burgundy font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Autumn Monograph · Paris &amp; Milan
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
            Architectural Ceramics &amp;{" "}
            <span className="italic text-burgundy">Tactile Stone</span>.
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-xl leading-relaxed">
            Maison Solenne collaborates with interior architects and collectors to
            produce numbered sculptural objects crafted from limestone, smoked
            clay, and cast bronze.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-2xl bg-burgundy text-ivory p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-6 top-6 h-28 w-28 rounded-t-full border border-soft-rose/40 bg-ivory/10" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-soft-rose">
              Featured Edition
            </span>
            <div>
              <p className="font-serif text-3xl">Solstice Series</p>
              <p className="text-xs text-ivory/75 mt-1">
                Hand-thrown stoneware &amp; travertine plinths
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Filter */}
      <section id="solenne-objects" className="px-6 sm:px-10 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-serif text-3xl">Selected Objects</h2>
          <div className="flex flex-wrap gap-2">
            {["All", "Vessels", "Lighting", "Tables"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab
                    ? "bg-burgundy text-ivory"
                    : "border border-charcoal/15 text-charcoal-muted hover:text-charcoal"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((piece) => (
            <div
              key={piece.id}
              className="rounded-2xl border border-charcoal/10 bg-ivory p-4 flex flex-col justify-between"
            >
              <div
                className={`aspect-[4/5] rounded-xl p-5 flex flex-col justify-between ${piece.tone}`}
              >
                <span className="text-[10px] uppercase tracking-[0.18em] opacity-80">
                  {piece.category}
                </span>
                <span className="font-serif text-xl leading-snug">
                  {piece.name.split("—")[0]}
                </span>
              </div>
              <div className="pt-4 space-y-1">
                <p className="text-sm font-medium">{piece.name}</p>
                <p className="text-xs text-charcoal-muted">
                  {piece.dimensions} · {piece.edition}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPiece(piece.name);
                    setSent(false);
                  }}
                  className="mt-2 inline-block text-xs uppercase tracking-[0.15em] font-semibold text-burgundy hover:underline"
                >
                  Request Dossier →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trade / Commission Inquiry */}
      <section
        id="solenne-commission"
        className="px-6 sm:px-10 py-14 bg-ivory border-t border-charcoal/10"
      >
        <div className="max-w-xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-rose font-semibold">
            Private &amp; Trade Desk
          </p>
          <h2 className="font-serif text-3xl">Request Object Specifications</h2>

          {sent ? (
            <div className="rounded-2xl border border-burgundy/25 bg-ivory-soft p-6 text-sm space-y-2">
              <div className="inline-flex items-center gap-2 text-burgundy font-semibold">
                <Check className="w-4 h-4" />
                <span>Specification Dossier Sent (Demo)</span>
              </div>
              <p className="text-charcoal-muted">
                In a live client build, {clientEmail} would receive the tear-sheet
                for <strong>{selectedPiece}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleInquiry} className="space-y-3 text-left">
              <select
                value={selectedPiece}
                onChange={(e) => setSelectedPiece(e.target.value)}
                className="w-full rounded-xl border border-charcoal/15 bg-ivory-soft px-4 py-3 text-sm"
              >
                {PIECES.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="Enter your studio email..."
                  className="flex-1 rounded-xl border border-charcoal/15 bg-ivory-soft px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
                >
                  Send Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
