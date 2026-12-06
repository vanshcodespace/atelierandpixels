"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDemoRoute = pathname?.startsWith("/demos");

  return (
    <MotionConfig reducedMotion="user">
      {!isDemoRoute && <Navbar />}
      <main id="main-content">{children}</main>
      {!isDemoRoute && <Footer />}
      {!isDemoRoute && <FloatingWhatsApp />}
    </MotionConfig>
  );
}
