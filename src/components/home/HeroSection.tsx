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
    "919440285678",
    "Namaste Dr. Jamal Khan, I would like to book an appointment for an Ayurvedic consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-900 to-forest-950 text-white py-12 sm:py-16 lg:py-24 border-b border-forest-900">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Right Column on Desktop / First on Mobile: Arch-Framed 4:5 Portrait */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="animate-hero-image relative mx-auto max-w-xs sm:max-w-sm lg:max-w-none">
              <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl overflow-hidden border-2 border-turmeric-400/40 shadow-2xl bg-forest-950">
                <Image
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80"
                  alt="Authentic Kerala Ayurvedic therapy, herbal oils, and wellness care at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 460px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />

                {/* Compact Doctor Overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-ivory-300 shadow-card">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-forest-900 font-semibold uppercase tracking-wider">
                        Authorized Clinic Physician
                      </p>
                      <p className="text-base sm:text-lg font-semibold font-heading text-ink-heading truncate">
                        Dr. Khaja Mastan, B.A.M.S.
                      </p>
                      <p className="text-sm text-ink-body truncate">
                        Practicing Dr. Mohammed Jamal Khan&apos;s Treatments
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-turmeric-50 border border-turmeric-300 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-forest-900" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Column on Desktop / Second on Mobile: Headline, 2-Line Subcopy, 2 CTAs */}
          <div
            lang={language === "te" ? "te" : "en"}
            className="order-2 lg:order-1 lg:col-span-7 space-y-5 text-center lg:text-left"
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
              className="animate-hero-fade text-base sm:text-lg text-ivory-200/95 leading-relaxed max-w-xl mx-auto lg:mx-0 line-clamp-2"
            >
              {language === "te" ? (
                t.hero.subtitle
              ) : (
                <>
                  Authorized clinic led by Dr. Khaja Mastan, B.A.M.S., practicing Dr. Mohammed Jamal Khan&apos;s classical treatments and <em className="italic text-turmeric-300">Nadi Pariksha</em> (pulse examination).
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
                <span>Trunk Road, Opp. Children&apos;s Park, Nellore</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
