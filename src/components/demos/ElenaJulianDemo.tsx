"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Check, Clock, MapPin } from "lucide-react";

const SCHEDULE = [
  {
    day: "Friday · Sept 18",
    title: "Aperitivo in the Olive Grove",
    time: "6:00 PM — 10:00 PM",
    venue: "Tenuta Il Colle Courtyard, Pienza",
    dress: "Warm Linen & Garden Cocktail",
  },
  {
    day: "Saturday · Sept 19",
    title: "The Ceremony & Candlelit Dinner",
    time: "4:30 PM — Midnight",
    venue: "Villa San Lorenzo Gardens",
    dress: "Black Tie Optional",
  },
  {
    day: "Sunday · Sept 20",
    title: "Farewell Long-Table Brunch",
    time: "11:00 AM — 2:30 PM",
    venue: "Poolside Pergola, Pienza",
    dress: "Relaxed Italian Summer",
  },
];

export function ElenaJulianDemo() {
  const [activeDay, setActiveDay] = useState(0);
  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [dietary, setDietary] = useState("");
  const [rsvpDone, setRsvpDone] = useState(false);

  const [countdown, setCountdown] = useState({
    days: 102,
    hours: 14,
    minutes: 36,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        return { ...prev, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const submitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setRsvpDone(true);
  };

  return (
    <div className="bg-[#F5EFE8] text-[#29251F] min-h-full">
      {/* Header */}
      <div className="px-6 sm:px-10 py-5 border-b border-charcoal/10 flex items-center justify-between text-xs uppercase tracking-[0.2em]">
        <span className="text-burgundy font-semibold">E &amp; J</span>
        <span className="text-charcoal-muted">Concept Project · Wedding Suite</span>
      </div>

      {/* Hero */}
      <section className="px-6 sm:px-10 py-14 sm:py-20 text-center max-w-3xl mx-auto space-y-6">
        <div className="mx-auto w-28 h-28 rounded-t-full border border-burgundy/35 bg-ivory-soft flex flex-col items-center justify-center">
          <span className="font-serif italic text-3xl text-burgundy">E &amp; J</span>
          <span className="text-[9px] uppercase tracking-[0.22em] text-dusty-rose mt-1">
            Val d&apos;Orcia
          </span>
        </div>

        <p className="text-xs uppercase tracking-[0.24em] text-dusty-rose font-semibold">
          September 18 – 20, 2026 · Tuscany, Italy
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
          Elena Moretti <span className="italic text-burgundy">&amp;</span>{" "}
          Julian Vance
        </h1>
        <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
          Together with their families, Elena and Julian invite you to share
          three autumn days of music, long tables, and quiet celebration in the
          Tuscan hills.
        </p>

        {/* Live Countdown */}
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto pt-4">
          {[
            { label: "Days", val: countdown.days },
            { label: "Hours", val: countdown.hours },
            { label: "Minutes", val: countdown.minutes },
            { label: "Seconds", val: countdown.seconds },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-xl border border-charcoal/12 bg-ivory-soft py-3 px-2"
            >
              <p className="font-serif text-2xl sm:text-3xl text-burgundy">
                {String(unit.val).padStart(2, "0")}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-muted">
                {unit.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Weekend Schedule */}
      <section className="px-6 sm:px-10 py-12 bg-ivory-soft border-y border-charcoal/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-6">
            Weekend Itinerary
          </h2>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {SCHEDULE.map((item, idx) => (
              <button
                key={item.day}
                type="button"
                onClick={() => setActiveDay(idx)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  activeDay === idx
                    ? "bg-burgundy text-ivory"
                    : "border border-charcoal/15 bg-ivory text-charcoal-muted hover:text-charcoal"
                }`}
              >
                {item.day}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-charcoal/10 bg-ivory p-7 space-y-3 text-center">
            <h3 className="font-serif text-2xl text-burgundy">
              {SCHEDULE[activeDay].title}
            </h3>
            <div className="flex flex-wrap justify-center gap-5 text-xs text-charcoal-muted pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-dusty-rose" />
                {SCHEDULE[activeDay].time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-dusty-rose" />
                {SCHEDULE[activeDay].venue}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-dusty-rose" />
                {SCHEDULE[activeDay].dress}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive RSVP */}
      <section className="px-6 sm:px-10 py-14 max-w-xl mx-auto">
        <div className="text-center mb-6 space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-rose font-semibold">
            Kindly Reply
          </p>
          <h2 className="font-serif text-3xl">RSVP Card</h2>
        </div>

        {rsvpDone ? (
          <div className="rounded-2xl border border-burgundy/25 bg-ivory-soft p-7 text-center space-y-3">
            <div className="inline-flex items-center gap-2 text-burgundy font-semibold text-sm">
              <Check className="w-4 h-4" />
              <span>RSVP Recorded (Demo Preview)</span>
            </div>
            <p className="text-sm text-charcoal-muted">
              Thank you, <strong>{guestName}</strong>! Status:{" "}
              {attending === "yes"
                ? "Joyfully Attending"
                : "Regretfully Unable to Attend"}
              {dietary ? ` · Notes: ${dietary}` : ""}
            </p>
            <button
              type="button"
              onClick={() => setRsvpDone(false)}
              className="text-xs uppercase tracking-[0.15em] text-burgundy underline"
            >
              Edit Response
            </button>
          </div>
        ) : (
          <form
            onSubmit={submitRsvp}
            className="rounded-2xl border border-charcoal/12 bg-ivory-soft p-6 space-y-4"
          >
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your full name(s)"
              className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttending("yes")}
                className={`rounded-xl py-2.5 text-xs font-medium border ${
                  attending === "yes"
                    ? "bg-burgundy text-ivory border-burgundy"
                    : "border-charcoal/15 bg-ivory text-charcoal"
                }`}
              >
                Joyfully Accepts
              </button>
              <button
                type="button"
                onClick={() => setAttending("no")}
                className={`rounded-xl py-2.5 text-xs font-medium border ${
                  attending === "no"
                    ? "bg-charcoal text-ivory border-charcoal"
                    : "border-charcoal/15 bg-ivory text-charcoal"
                }`}
              >
                Regretfully Declines
              </button>
            </div>
            <input
              type="text"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="Dietary preferences or song request (optional)"
              className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-burgundy py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
            >
              Confirm RSVP
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
