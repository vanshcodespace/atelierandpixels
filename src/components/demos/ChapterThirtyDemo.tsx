"use client";

import React, { useRef, useState } from "react";
import { Heart, Music, Send, VolumeX } from "lucide-react";

const CHAPTERS = [
  {
    era: "Chapter I · 1996–2010",
    title: "Sunday Mornings & Film Cameras",
    caption:
      "Growing up with dusty cassettes, handwritten postcards, and rooftop kites.",
    color: "bg-[#D8B5B5]/45",
  },
  {
    era: "Chapter II · 2011–2019",
    title: "Late-Night Chai & Studio Floors",
    caption:
      "University friendships, train journeys with sketchbooks, and first exhibitions.",
    color: "bg-[#A64D5D]/20",
  },
  {
    era: "Chapter III · 2020–2026",
    title: "Long Tables & New Cities",
    caption:
      "Turning thirty surrounded by the people who make every city feel like home.",
    color: "bg-[#720D20]/15",
  },
];

const INITIAL_WISHES = [
  {
    from: "Rohan & Kabir",
    note: "Here is to another decade of midnight playlists, spontaneous flights, and warm laughter.",
  },
  {
    from: "Ananya",
    note: "May thirty bring slower mornings, bold creative leaps, and endless reasons to celebrate.",
  },
];

export function ChapterThirtyDemo() {
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const toggleMusic = () => {
    if (playing) {
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
      setPlaying(false);
      return;
    }

    try {
      const Ctx = window.AudioContext;
      const ctx = new Ctx();
      audioCtxRef.current = ctx;

      // Gentle warm ambient chord shimmer
      const freqs = [261.63, 329.63, 392.0, 493.88];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.8 + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 5.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 5.6);
      });
      setPlaying(true);
      setTimeout(() => {
        setPlaying(false);
      }, 5600);
    } catch {
      setPlaying(false);
    }
  };

  const addWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !message.trim()) return;
    setWishes((prev) => [{ from: sender.trim(), note: message.trim() }, ...prev]);
    setSender("");
    setMessage("");
  };

  return (
    <div className="bg-[#FAF6F1] text-[#29251F] min-h-full">
      {/* Header */}
      <div className="px-6 sm:px-10 py-5 border-b border-charcoal/10 flex items-center justify-between">
        <div>
          <p className="font-serif italic text-xl text-burgundy">
            Chapter Thirty
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-dusty-rose">
            Concept Project · Birthday Keepsake
          </p>
        </div>

        <button
          type="button"
          onClick={toggleMusic}
          className="inline-flex items-center gap-2 rounded-full border border-burgundy/30 bg-ivory px-4 py-1.5 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
        >
          {playing ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>Pause Chime</span>
            </>
          ) : (
            <>
              <Music className="w-3.5 h-3.5" />
              <span>Play Ambient Note</span>
            </>
          )}
        </button>
      </div>

      {/* Hero */}
      <section className="px-6 sm:px-10 py-14 text-center max-w-2xl mx-auto space-y-4">
        <p className="text-xs uppercase tracking-[0.24em] text-dusty-rose font-semibold">
          A Milestone Celebration
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
          Thirty Years of <span className="italic text-burgundy">Maya</span>
        </h1>
        <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
          An interactive keepsake gathering photographs, milestones, and
          birthday notes from friends near and far.
        </p>
      </section>

      {/* Photo Chapters */}
      <section className="px-6 sm:px-10 pb-14 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {CHAPTERS.map((ch) => (
          <div
            key={ch.era}
            className={`rounded-2xl border border-charcoal/10 p-6 space-y-3 ${ch.color}`}
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold">
              {ch.era}
            </p>
            <h2 className="font-serif text-2xl">{ch.title}</h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              {ch.caption}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Guestbook */}
      <section className="px-6 sm:px-10 py-14 bg-ivory border-t border-charcoal/10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={addWish}
            className="md:col-span-5 rounded-2xl border border-charcoal/12 bg-ivory-soft p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-burgundy">
              <Heart className="w-4 h-4" />
              <h3 className="font-serif text-2xl">Leave a Birthday Note</h3>
            </div>
            <input
              type="text"
              required
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-charcoal/15 bg-ivory px-3.5 py-2.5 text-sm"
            />
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a favourite memory or wish..."
              className="w-full rounded-xl border border-charcoal/15 bg-ivory px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-burgundy py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Pin Note to Wall</span>
            </button>
          </form>

          <div className="md:col-span-7 space-y-4">
            <h3 className="font-serif text-2xl">Memory Wall ({wishes.length})</h3>
            {wishes.map((w, i) => (
              <div
                key={`${w.from}-${i}`}
                className="rounded-2xl border border-charcoal/10 bg-ivory-soft p-5 space-y-2"
              >
                <p className="font-serif italic text-lg text-charcoal">
                  &ldquo;{w.note}&rdquo;
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-dusty-rose font-semibold">
                  — {w.from}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
