"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Phone, MessageCircle, Shield, Award, CheckCircle2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppLink } from "@/lib/utils";

export default function HeroSection() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppLink(
    "919440285678",
    "Namaste Dr. Jamal Khan, I would like to book an appointment for an Ayurvedic consultation at Sree Sanjeevani, Nellore."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-forest-800">
      {/* Radiant Green & White Particle Matrix */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34D399_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Ancient Ayurvedic Wisdom for <span className="text-emerald-300 underline decoration-emerald-400/50 decoration-wavy">Natural Healing</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-emerald-100/90 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            {/* Key Clinical Pillars (White Glass Cards on Deep Green) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl hover:bg-white/15 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="text-xs text-white font-semibold">Nadi Pariksha (Pulse Exam)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl hover:bg-white/15 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="text-xs text-white font-semibold">Classical Kerala Therapies</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl hover:bg-white/15 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="text-xs text-white font-semibold">Pure GMP Herbals</span>
              </div>
            </div>

            {/* CTAs: Crisp White and Emerald Combination */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-emerald-50 text-forest-950 font-extrabold text-base shadow-2xl hover:scale-105 transition-all duration-200 border-2 border-white group"
              >
                <Calendar className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span>{t.hero.bookButton}</span>
                <ArrowRight className="w-4 h-4 ml-1 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-forest-800/80 hover:bg-forest-800 text-white font-bold text-base border-2 border-emerald-400/40 hover:border-emerald-300 transition-colors shadow-lg"
              >
                <span>{t.hero.servicesButton}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-emerald transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Doctor Note */}
            <div className="pt-2 text-xs text-emerald-200/90 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Dr. Jamal Khan • B.A.M.S. Registered Practitioner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Nellore, Andhra Pradesh</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Radiant White-Green Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Emerald Glow Frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-teal-300 rounded-3xl blur-xl opacity-40"></div>

              <div className="relative rounded-3xl overflow-hidden bg-forest-900 border-2 border-white/20 shadow-2xl">
                {/* Visual Image */}
                <div className="relative h-72 sm:h-84 w-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80"
                    alt="Traditional Kerala Ayurvedic therapy oils and brass vessel in Nellore clinic"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />

                  {/* White Card Overlay on Image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-emerald-100 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[11px] text-emerald-700 font-bold uppercase tracking-wider">
                          Chief Ayurvedic Physician
                        </div>
                        <div className="text-base font-bold text-forest-950">Dr. Jamal Khan</div>
                        <div className="text-xs text-emerald-800 font-medium">
                          Specialist in Kerala Panchakarma Chikitsa
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center text-white font-heading font-bold text-lg shadow-emerald">
                        వై
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Sub-details */}
                <div className="p-5 bg-forest-950 space-y-3">
                  <div className="text-xs text-emerald-100 leading-relaxed">
                    <strong className="text-white">Location:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP.
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-forest-800 text-emerald-200">
                    <span className="font-semibold text-emerald-300">Morning: 9:00 AM – 1:00 PM</span>
                    <span className="font-semibold text-emerald-300">Evening: 5:00 PM – 8:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
