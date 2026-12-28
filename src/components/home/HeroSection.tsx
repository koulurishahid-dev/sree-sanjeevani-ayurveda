"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, MessageCircle, MapPin, Star, Sparkles, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppLink } from "@/lib/utils";
import { BLUR_DATA_URL } from "@/lib/imagePlaceholder";

export default function HeroSection() {
  const { language } = useLanguage();
  const isTe = language === "te";
  const prefersReduced = useReducedMotion();
  const [statusText, setStatusText] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 3600000 * 5.5);
    const day = ist.getDay();
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const closeMin = day === 0 ? 22 * 60 + 30 : 22 * 60;
    const open = mins >= 9 * 60 && mins < closeMin;
    const closeLabel = day === 0 ? "10:30 PM" : "10:00 PM";
    setStatusText({
      open,
      label: open
        ? isTe
          ? `ఇప్పుడు తెరిచి ఉంది · ${closeLabel} వరకు`
          : `Open now · OPD till ${closeLabel}`
        : isTe
        ? "ఉదయం 9:00 గంటలకు తెరుస్తుంది"
        : "Closed now · Opens 9:00 AM",
    });
  }, [isTe]);

  const whatsappUrl = buildWhatsAppLink(
    "917075649399",
    isTe
      ? "నమస్కారం, శ్రీ సంజీవని ఆయుర్వేద వైద్యాలయంలో అపాయింట్‌మెంట్ గురించి తెలుసుకోవాలనుకుంటున్నాను."
      : "Namaste, I would like to book an appointment at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  const fadeItem = (delay: number) => ({
    initial: prefersReduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: prefersReduced ? 0 : 0.65, delay: prefersReduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="ayur-hero relative pt-8 pb-16 sm:pt-11 sm:pb-20 overflow-hidden">
      {/* Dual Counter-Rotating Sacred Mandala Behind Hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 460"
        fill="none"
        className="ayur-mandala-spin pointer-events-none hidden sm:block absolute -top-24 -right-28 w-[520px] h-[520px] opacity-[0.14]"
      >
        <circle cx="230" cy="230" r="216" stroke="#C8901E" strokeWidth="1" />
        <circle cx="230" cy="230" r="184" stroke="#F4EBD9" strokeWidth="0.8" strokeDasharray="3 7" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 230 230)`}>
            <path
              d="M230 34 Q248 92 230 132 Q212 92 230 34Z"
              stroke="#C8901E"
              strokeWidth="0.95"
            />
            <circle cx="230" cy="18" r="2.2" fill="#C8901E" opacity="0.65" />
          </g>
        ))}
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="ayur-mandala-spin-reverse pointer-events-none hidden md:block absolute top-14 -right-4 w-[320px] h-[320px] opacity-[0.11]"
      >
        <circle cx="160" cy="160" r="138" stroke="#C8901E" strokeWidth="0.9" strokeDasharray="5 5" />
        <circle cx="160" cy="160" r="96" stroke="#F4EBD9" strokeWidth="0.8" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 30} 160 160)`}
            d="M160 44 Q174 88 160 116 Q146 88 160 44Z"
            stroke="#F4EBD9"
            strokeWidth="0.85"
          />
        ))}
      </svg>

      {/* Subtle Floating Golden Light Motes */}
      <span aria-hidden="true" className="ayur-mote ayur-mote-1 w-2.5 h-2.5 top-[22%] left-[12%]" />
      <span aria-hidden="true" className="ayur-mote ayur-mote-2 w-2 h-2 top-[68%] left-[42%]" />
      <span aria-hidden="true" className="ayur-mote ayur-mote-3 w-3 h-3 top-[28%] right-[36%]" />
      <span aria-hidden="true" className="ayur-mote ayur-mote-4 w-2 h-2 bottom-[24%] right-[10%]" />

      {/* Fine Line-Art Drifting Tulsi & Neem Leaves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="ayur-leaf-drift-1 pointer-events-none hidden md:block absolute top-12 left-6 w-14 h-14 text-[#C8901E]"
      >
        <path
          d="M14 50 C14 26 28 14 50 12 C48 34 36 48 14 50Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M14 50 L42 20" stroke="currentColor" strokeWidth="0.95" />
        <path d="M24 40 L34 39 M31 32 L32 23" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="ayur-leaf-drift-2 pointer-events-none hidden md:block absolute bottom-12 left-[47%] w-12 h-12"
      >
        <path
          d="M16 48 C18 28 30 16 48 14 C46 32 34 44 16 48Z"
          stroke="#F4EBD9"
          strokeWidth="1.1"
        />
        <path d="M16 48 L40 22" stroke="#C8901E" strokeWidth="0.9" />
      </svg>

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Right: Doctor Portrait in Temple-Arch Frame with Pedestal Nameplate */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.8, delay: prefersReduced ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[250px] sm:max-w-[295px] lg:max-w-[335px]"
            >
              {/* Soft Breathing Golden Halo behind arch */}
              <div
                aria-hidden="true"
                className="ayur-aura-pulse absolute -inset-5 rounded-t-full rounded-b-3xl bg-gradient-to-b from-[#C8901E]/32 via-[#C8901E]/10 to-transparent blur-2xl pointer-events-none"
              />

              {/* Tiny Keraliya temple-arch gold finial dot at apex */}
              <div
                aria-hidden="true"
                className="relative z-20 flex flex-col items-center -mb-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5B94C] shadow-[0_0_12px_rgba(200,144,30,0.85)] ring-2 ring-[#173021]" />
              </div>

              {/* Unified Arch + Pedestal Card */}
              <div className="relative rounded-t-full rounded-b-2xl p-[5px] bg-gradient-to-b from-[#D4A32E] via-[#C8901E]/75 to-[#8C6A2F]/65 shadow-[0_22px_48px_rgba(8,20,13,0.55),0_0_30px_rgba(200,144,30,0.18)]">
                <div className="rounded-t-full rounded-b-[13px] overflow-hidden bg-[#162C1F] border border-[#F4EBD9]/25">
                  {/* Portrait area — clean headroom, warm harmonized tone, zero covering box */}
                  <div className="relative aspect-[4/4.35] w-full overflow-hidden bg-[#1C3B28]">
                    <Image
                      src="/images/dr-khaja-mastan.png"
                      alt="Dr. Khaja Mastan, B.A.M.S., Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore"
                      fill
                      sizes="(max-width: 768px) 250px, 335px"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover object-[50%_10%] scale-[1.01] brightness-[0.94] contrast-[1.03] saturate-[0.78]"
                      priority
                    />
                    {/* Soft warm vignette blending edges seamlessly into the deep forest arch */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_48%,rgba(21,42,29,0.58)_100%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#162C1F] via-[#162C1F]/12 to-transparent"
                    />
                  </div>

                  {/* Attached Sandalwood Pedestal Nameplate (nothing blocks the photo) */}
                  <div className="relative bg-gradient-to-b from-[#F8F1E3] to-[#EFE2C6] px-4 py-3.5 text-center border-t border-[#C8901E]/60">
                    <div className="flex items-center justify-center gap-2 mb-0.5">
                      <span className="h-px w-5 bg-[#C8901E]/60" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8502F]">
                        {isTe ? "3వ తరం మూలికా వైద్యులు" : "3rd Generation Herbal Practitioner"}
                      </span>
                      <span className="h-px w-5 bg-[#C8901E]/60" />
                    </div>
                    <p className="ayur-heading text-lg sm:text-xl font-semibold text-[#1F3D2B] leading-tight">
                      Dr. K. Khaja Mastan
                    </p>
                    <p className="text-xs font-semibold text-[#8C6A2F] mt-0.5">
                      B.A.M.S. · Special Care: Infertility
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Left: Staggered Content & Trust Signals */}
          <div
            lang={isTe ? "te" : "en"}
            className="order-2 lg:order-1 lg:col-span-7 space-y-4 text-center lg:text-left"
          >
            <motion.div
              {...fadeItem(0.05)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              {statusText && (
                <div className="ayur-status-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      statusText.open ? "bg-[#C8901E] animate-pulse" : "bg-[#A8502F]"
                    }`}
                  />
                  <span>{statusText.label}</span>
                </div>
              )}
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#E5B94C]/90">
                {isTe ? "2008 నుండి · నెల్లూరు" : "Est. 2008 · Nellore"}
              </span>
            </motion.div>

            <motion.h1
              {...fadeItem(0.14)}
              style={{ fontSize: "clamp(2.25rem, 4.3vw, 3.55rem)", lineHeight: 1.08 }}
              className="ayur-hero-title font-heading font-semibold tracking-tight"
            >
              {isTe ? (
                "శ్రీ సంజీవని ఆయుర్వేద వైద్యాలయం"
              ) : (
                <>
                  Sree Sanjeevani
                  <span className="block text-[#F4EBD9]/95">Ayurvedha Vaidyalayam</span>
                </>
              )}
            </motion.h1>

            <motion.p
              {...fadeItem(0.22)}
              className="ayur-hero-subtitle text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {isTe
                ? "నెల్లూరులో శాస్త్రీయ కేరళీయ పంచకర్మ చికిత్సలు, జనరల్ బాడీ & రిలాక్స్ మసాజ్."
                : "Keraliya Panchakarma, General Body & Relaxation Massage, and special care for Infertility."}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              {...fadeItem(0.3)}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1.5"
            >
              <Link
                href="/book"
                className="ayur-btn-gold w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2 px-7 rounded-full font-semibold text-base"
              >
                <Calendar className="w-5 h-5" />
                <span>{isTe ? "అపాయింట్‌మెంట్ బుక్ చేయండి" : "Book appointment"}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ayur-btn-outline w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2 px-6 rounded-full font-semibold text-base"
              >
                <MessageCircle className="w-5 h-5 text-[#C8901E]" />
                <span>{isTe ? "వాట్సాప్" : "WhatsApp"}</span>
              </a>
            </motion.div>

            {/* Compact Trust Strip */}
            <motion.div
              {...fadeItem(0.38)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-[#F4EBD9]/90"
            >
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#C8901E] text-[#C8901E]" />
                <span>4.9★ Google &amp; Justdial</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C8901E]" />
                <span>{isTe ? "కేరళ పంచకర్మ" : "Keraliya Panchakarma"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C8901E]" />
                <span>{isTe ? "OPD 9 AM–10 PM" : "OPD 9 AM–10 PM"}</span>
              </span>
            </motion.div>

            <motion.p
              {...fadeItem(0.44)}
              className="text-xs sm:text-sm text-[#F4EBD9]/80 flex items-center justify-center lg:justify-start gap-1.5"
            >
              <MapPin className="w-4 h-4 text-[#C8901E] shrink-0" />
              <span>
                {isTe
                  ? "నవత ట్రాన్స్‌పోర్ట్ పక్కన, జేమ్స్ గార్డెన్, నెల్లూరు"
                  : "Beside Navata Transport, James Garden, Nellore · On-site parking"}
              </span>
            </motion.p>
          </div>
        </div>
      </div>

      {/* Minimal Keraliya brass urli vessel pouring flowing gold oil thread */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex flex-col items-center absolute bottom-0 left-1/2 -translate-x-1/2 z-10"
      >
        <svg width="74" height="22" viewBox="0 0 74 22" fill="none">
          <path
            d="M14 5C17 13 25 17 37 17C49 17 57 13 60 5"
            stroke="#C8901E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M9 5H65" stroke="#C8901E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="ayur-oil-stream w-[3px] h-5 rounded-full" />
      </div>
    </section>
  );
}
