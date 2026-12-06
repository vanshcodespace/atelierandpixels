import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading Atelier & Pixels"
      className="min-h-screen bg-ivory flex flex-col items-center justify-center gap-4 px-6"
    >
      <div className="relative h-12 w-12 flex items-center justify-center">
        <span className="absolute inset-0 rounded-xl border border-burgundy/25 animate-ping" />
        <span className="h-9 w-9 rounded-lg border border-burgundy flex items-center justify-center font-serif italic text-burgundy text-lg">
          A
        </span>
      </div>
      <p className="text-xs uppercase tracking-[0.26em] text-dusty-rose font-medium">
        Atelier &amp; Pixels
      </p>
    </div>
  );
}
