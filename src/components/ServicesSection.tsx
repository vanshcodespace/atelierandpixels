"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Cake,
  CalendarHeart,
  Check,
  Sparkles,
  Ticket,
  UserCheck,
} from "lucide-react";
import { SERVICES, type ServiceId } from "@/data/studio";
import { EDITORIAL_EASE, SectionHeader } from "./MotionPrimitives";

const SERVICE_ICONS: Record<ServiceId, React.ReactNode> = {
  wedding: <CalendarHeart className="w-5 h-5" aria-hidden="true" />,
  birthday: <Cake className="w-5 h-5" aria-hidden="true" />,
  business: <Briefcase className="w-5 h-5" aria-hidden="true" />,
  personal: <UserCheck className="w-5 h-5" aria-hidden="true" />,
  events: <Ticket className="w-5 h-5" aria-hidden="true" />,
  custom: <Sparkles className="w-5 h-5" aria-hidden="true" />,
};

const SERVICE_TO_TYPE: Record<ServiceId, string> = {
  wedding: "Wedding Website",
  birthday: "Birthday Website",
  business: "Business Website",
  personal: "Personal / Portfolio Website",
  events: "Event Website",
  custom: "Custom Website / Unique Idea",
};

interface ServicesSectionProps {
  onSelectService?: (websiteType: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleSelect = (id: ServiceId) => {
    const mapped = SERVICE_TO_TYPE[id];
    if (onSelectService) {
      onSelectService(mapped);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-ivory-soft border-y border-charcoal/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <SectionHeader
            eyebrow="Studio Offerings"
            heading="What Can We Create For You?"
            description="From high-converting brand flagships and personal portfolios to intimate digital invitations and original web concepts—every website is tailored to your vision."
          />
          <p className="text-sm text-charcoal-muted max-w-xs lg:text-right">
            Select any discipline below to begin shaping your project inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="group relative flex flex-col justify-between rounded-2xl border border-charcoal/12 bg-ivory p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-burgundy/35 hover:shadow-[0_22px_45px_-22px_rgba(114,13,32,0.22)]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy/8 text-burgundy border border-burgundy/15 transition-colors duration-300 group-hover:bg-burgundy group-hover:text-ivory">
                    {SERVICE_ICONS[service.id]}
                  </span>
                  <span className="font-serif text-2xl italic text-dusty-rose/75">
                    {service.accentNumber}
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-dusty-rose font-semibold">
                  {service.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-medium text-charcoal">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-charcoal/10 pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-charcoal/90"
                    >
                      <Check
                        className="w-4 h-4 mt-0.5 shrink-0 text-burgundy"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelect(service.id)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-burgundy transition-all group-hover:gap-3"
                >
                  <span>Enquire for {service.title.replace(" Websites", "")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
