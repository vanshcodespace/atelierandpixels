"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/studio";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Atelier & Pixels on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5 rounded-full bg-burgundy text-ivory pl-3.5 pr-4 py-3 shadow-[0_14px_30px_-8px_rgba(114,13,32,0.55)] border border-soft-rose/25 transition-colors hover:bg-burgundy-dark"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-soft-rose/30 animate-ping"
        />
        <MessageCircle className="relative w-5 h-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline text-xs font-medium tracking-wide">
        WhatsApp Studio
      </span>
    </motion.a>
  );
}
