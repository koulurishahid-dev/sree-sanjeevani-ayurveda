"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  MessageCircle,
  ArrowRight,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppLink } from "@/lib/utils";
import { BLUR_DATA_URL } from "@/lib/imagePlaceholder";
import BotanicalMotif from "@/components/ui/BotanicalMotif";

export default function HeroSection() {
  const { language, t } = useLanguage();
  const whatsappUrl = buildWhatsAppLink(
    "917075649399",
    "Namaste Dr. Khaja Mastan, I would like to book an appointment for an Ayurvedic consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-900 to-forest-950 text-white py-8 sm:py-10 lg:py-12 border-b border-forest-900">
      {/* Subtle 5% opacity leaf & mandala motifs (desktop only for calm drift) */}
      <BotanicalMotif
        variant="mandala"
        className="hidden md:block absolute -top-24 -right-24 w-96 h-96 text-turmeric-400/5 pointer-events-none"
      />
      <BotanicalMotif
        variant="leaf"
        className="hidden md:block animate-leaf-drift absolute bottom-8 left-8 w-44 h-44 text-turmeric-400/5 pointer-events-none"
      />

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Right Column on Desktop / First on Mobile: Arch-Framed Portrait */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="animate-hero-image relative w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[340px]">
              <div className="relative aspect-[4/4.6] w-full rounded-t-full rounded-b-2xl overflow-hidden border-2 border-turmeric-400/40 shadow-2xl bg-forest-950">
                <Image
                  src="/images/dr-khaja-mastan.png"
                  alt="Dr. Khaja Mastan, B.A.M.S., Authorized Clinic Physician at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 340px, 360px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />

                {/* Compact Doctor Overlay */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-2xl border border-ivory-300 shadow-card">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] text-forest-900 font-semibold uppercase tracking-wider">
                        Authorized Clinic Physician
                      </p>
                      <p className="text-sm sm:text-base font-semibold font-heading text-ink-heading truncate">
                        Dr. Khaja Mastan, B.A.M.S.
                      </p>
                      <p className="text-xs text-ink-body truncate">
                        Jamal Khan&apos;s treatments also available
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-turmeric-50 border border-turmeric-300 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-forest-900" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Column on Desktop / Second on Mobile: Headline, Subcopy, CTAs */}
          <div
            lang={language === "te" ? "te" : "en"}
            className="order-2 lg:order-1 lg:col-span-7 space-y-4 text-center lg:text-left"
          >
            <div
              style={{ animationDelay: "0ms" }}
              className="animate-hero-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-950/70 border border-turmeric-400/40 text-turmeric-300 text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-turmeric-400" />
              <span>{t.hero.badge}</span>
            </div>

            <h1
              style={{ animationDelay: "80ms" }}
              className="animate-hero-fade font-heading font-semibold text-white tracking-tight"
            >
              {t.hero.title}
            </h1>

            <p
              style={{ animationDelay: "160ms" }}
              className="animate-hero-fade text-base sm:text-lg text-ivory-200/95 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {language === "te" ? (
                t.hero.subtitle
              ) : (
                <>
                  Authorized clinic led by Dr. Khaja Mastan, B.A.M.S., specializing in classical Kerala Panchakarma and <em className="italic text-turmeric-300">Nadi Pariksha</em> (pulse examination). Jamal Khan&apos;s treatments are also available in this hospital.
                </>
              )}
            </p>

            {/* Primary CTA + Secondary WhatsApp CTA + Text Link */}
            <div
              style={{ animationDelay: "240ms" }}
              className="animate-hero-fade flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <Link
                href="/book"
                className="btn-lift w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-turmeric-500 hover:bg-terracotta-500 text-forest-950 hover:text-white font-semibold text-sm sm:text-base shadow-turmeric"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hero.bookButton}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift animate-whatsapp-pulse w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest-950/80 hover:bg-forest-950 text-white font-semibold text-sm sm:text-base border border-turmeric-400/50"
                aria-label="Chat with Sree Sanjeevani clinic on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-turmeric-400" />
                <span>{t.hero.whatsappNow}</span>
              </a>
            </div>

            <div
              style={{ animationDelay: "320ms" }}
              className="animate-hero-fade pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-ivory-200"
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-turmeric-300 hover:text-turmeric-200 font-medium underline underline-offset-4"
              >
                <span>{t.hero.servicesButton}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <span className="inline-flex items-center gap-1.5 text-ivory-200/85">
                <MapPin className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span>Beside Navata Transport, James Garden, Nellore Bazar</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
