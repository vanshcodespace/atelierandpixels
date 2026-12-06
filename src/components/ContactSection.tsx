"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { BRAND, BUDGET_RANGES, WEBSITE_TYPES } from "@/data/studio";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "./MotionPrimitives";

interface ContactSectionProps {
  preselectedType?: string;
}

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  websiteType: string;
  budget: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  whatsapp: "",
  websiteType: WEBSITE_TYPES[0],
  budget: BUDGET_RANGES[1],
  description: "",
};

export function ContactSection({ preselectedType }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedType && WEBSITE_TYPES.includes(preselectedType)) {
      setForm((prev) => ({ ...prev, websiteType: preselectedType }));
    }
  }, [preselectedType]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = "Please share your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = data.whatsapp.replace(/[^\d+]/g, "");
    if (!digits || digits.replace(/\D/g, "").length < 7) {
      next.whatsapp = "Please enter a valid WhatsApp number with country code.";
    }
    if (!data.websiteType) {
      next.websiteType = "Please choose a website type.";
    }
    if (!data.budget) {
      next.budget = "Please choose an approximate budget range.";
    }
    if (!data.description.trim() || data.description.trim().length < 15) {
      next.description =
        "Tell us a little about your idea (at least 15 characters).";
    }
    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();
      if (!response.ok) {
        setStatus("error");
        setServerError(
          payload?.error ||
            "Something went wrong while sending your inquiry. Please try again or reach out on WhatsApp."
        );
        return;
      }

      setSubmittedData(form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setServerError(
        "Unable to reach the server right now. You can also message us directly on WhatsApp."
      );
    }
  };

  const buildWhatsappInquiryUrl = (data: FormState) => {
    const text = `Hello Atelier & Pixels!\n\nName: ${data.name}\nEmail: ${data.email}\nWhatsApp: ${data.whatsapp}\nWebsite Type: ${data.websiteType}\nBudget: ${data.budget}\n\nIdea:\n${data.description}`;
    return `https://wa.me/${BRAND.whatsappNumber.replace(/\+/g, "")}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-ivory relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Studio Info */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeader
              eyebrow="Start a Project"
              heading="Have an Idea? Let's Bring It to Life."
              description="Share what you are imagining—whether it is a brand flagship, a personal portfolio, an upcoming event, or a deeply personal celebration. We respond personally within 24 hours."
            />

            <Reveal delay={0.1} className="space-y-4">
              {/* WhatsApp Direct Card */}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-burgundy/25 bg-burgundy text-ivory p-5 transition-all duration-300 hover:bg-burgundy-dark hover:-translate-y-0.5 shadow-[0_14px_30px_-14px_rgba(114,13,32,0.55)]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ivory/15 text-ivory">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-soft-rose font-semibold">
                      Direct Conversation
                    </p>
                    <p className="font-serif text-xl font-medium">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-soft-rose transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Instagram Link */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-charcoal/12 bg-ivory-soft p-5 transition-all duration-300 hover:border-burgundy/35 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy/8 text-burgundy">
                    <Instagram className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-dusty-rose font-semibold">
                      Studio Journal
                    </p>
                    <p className="font-serif text-xl text-charcoal">
                      {BRAND.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-charcoal-muted group-hover:text-burgundy transition-colors"
                  aria-hidden="true"
                />
              </a>

              {/* Email Direct */}
              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center justify-between rounded-2xl border border-charcoal/12 bg-ivory-soft p-5 transition-all duration-300 hover:border-burgundy/35 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy/8 text-burgundy">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-dusty-rose font-semibold">
                      Studio Desk
                    </p>
                    <p className="text-sm sm:text-base font-medium text-charcoal">
                      {BRAND.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-charcoal-muted group-hover:text-burgundy transition-colors"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>

          {/* Right Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 rounded-3xl border border-charcoal/12 bg-ivory-soft p-6 sm:p-9 lg:p-10 shadow-[0_24px_55px_-28px_rgba(41,37,31,0.22)]"
          >
            {status === "success" && submittedData ? (
              <div className="py-8 text-center space-y-6">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <p className="text-xs uppercase tracking-[0.2em] text-dusty-rose font-semibold">
                    Inquiry Received
                  </p>
                  <h3 className="font-serif text-3xl text-charcoal">
                    Thank you, {submittedData.name}.
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    Your inquiry for a{" "}
                    <span className="font-medium text-charcoal">
                      {submittedData.websiteType}
                    </span>{" "}
                    has been received. We will follow up via email and WhatsApp
                    shortly.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsappInquiryUrl(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Also Send Brief on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setSubmittedData(null);
                    }}
                    className="inline-flex items-center rounded-full border border-charcoal/20 px-5 py-3 text-sm font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-charcoal/10 pb-4 mb-2 flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Project Inquiry Brief
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-1">
                      Tell us a little about what we can craft together.
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-dusty-rose font-semibold">
                    Step 01
                  </span>
                </div>

                {status === "error" && serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-burgundy/30 bg-burgundy/8 p-4 text-sm text-burgundy"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                    >
                      Your Name <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="e.g., Aarav Mehta"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-burgundy"
                    />
                    {errors.name && (
                      <p id="err-name" className="mt-1.5 text-xs text-burgundy">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                    >
                      Email Address <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-burgundy"
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1.5 text-xs text-burgundy">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                    >
                      WhatsApp Number <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="contact-whatsapp"
                      name="whatsapp"
                      type="tel"
                      required
                      value={form.whatsapp}
                      onChange={(e) => handleChange("whatsapp", e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={
                        errors.whatsapp ? "err-whatsapp" : undefined
                      }
                      className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-burgundy"
                    />
                    {errors.whatsapp && (
                      <p
                        id="err-whatsapp"
                        className="mt-1.5 text-xs text-burgundy"
                      >
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                    >
                      Type of Website <span className="text-burgundy">*</span>
                    </label>
                    <select
                      id="contact-type"
                      name="websiteType"
                      value={form.websiteType}
                      onChange={(e) =>
                        handleChange("websiteType", e.target.value)
                      }
                      className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal transition-colors focus:border-burgundy"
                    >
                      {WEBSITE_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                  >
                    Approximate Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(e) => handleChange("budget", e.target.value)}
                    className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal transition-colors focus:border-burgundy"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs uppercase tracking-[0.15em] font-semibold text-charcoal/85 mb-2"
                  >
                    Project Description <span className="text-burgundy">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Share your idea, inspiration, key pages or features needed, and your ideal timeline..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? "err-description" : undefined
                    }
                    className="w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-burgundy resize-y"
                  />
                  {errors.description && (
                    <p
                      id="err-description"
                      className="mt-1.5 text-xs text-burgundy"
                    >
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-burgundy px-7 py-3.5 text-sm font-medium text-ivory shadow-[0_14px_30px_-10px_rgba(114,13,32,0.55)] transition-all duration-300 hover:bg-burgundy-dark disabled:opacity-65 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-charcoal-muted">
                    No spam. Direct studio response within 24 hours.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
