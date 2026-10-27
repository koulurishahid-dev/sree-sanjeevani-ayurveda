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
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-900 via-forest-800 to-forest-900 text-ivory-50 pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-forest-700">
      {/* Decorative Ayurvedic Pattern Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D9B976_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-700/80 border border-gold-400/40 text-gold-300 text-xs sm:text-sm font-medium shadow-inner">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping"></span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ivory-50 tracking-tight leading-tight">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-ivory-200 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            {/* Key Clinical Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="flex items-center gap-2.5 bg-forest-800/60 border border-forest-600/60 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs text-ivory-100 font-medium">Nadi Pariksha (Pulse Exam)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-forest-800/60 border border-forest-600/60 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs text-ivory-100 font-medium">Classical Kerala Therapies</span>
              </div>
              <div className="flex items-center gap-2.5 bg-forest-800/60 border border-forest-600/60 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs text-ivory-100 font-medium">Pure GMP Herbals</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 border border-gold-300"
              >
                <Calendar className="w-5 h-5 text-forest-950" />
                <span>{t.hero.bookButton}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest-800 hover:bg-forest-700 text-ivory-100 font-semibold text-base border border-forest-600 transition-colors"
              >
                <span>{t.hero.servicesButton}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Quick Contact & Verification Note */}
            <div className="pt-2 text-xs text-sage-300 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-gold-400" />
                <span>Dr. Jamal Khan • B.A.M.S. Registered Practitioner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-gold-400" />
                <span>Nellore, Andhra Pradesh</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow / Border Frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-400/40 to-sage-500/30 rounded-3xl blur-lg opacity-70"></div>

              <div className="relative rounded-3xl overflow-hidden bg-forest-800 border border-forest-600 shadow-2xl">
                {/* Visual Image */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80"
                    alt="Traditional Kerala Ayurvedic therapy oils and brass vessel in Nellore clinic"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />

                  {/* Badge on Image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-forest-900/90 backdrop-blur-md p-4 rounded-2xl border border-forest-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                          Chief Physician
                        </div>
                        <div className="text-base font-bold text-ivory-50">Dr. Jamal Khan</div>
                        <div className="text-xs text-sage-300">
                          Specialist in Kerala Panchakarma Chikitsa
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-forest-700 border border-gold-400/50 flex items-center justify-center text-gold-400 font-heading font-bold text-lg shadow-md">
                        వై
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Sub-details */}
                <div className="p-5 bg-forest-900/80 space-y-3">
                  <div className="text-xs text-ivory-200 leading-relaxed">
                    <strong className="text-gold-300">Location:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP.
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-forest-800">
                    <span className="text-sage-300">Morning: 9:00 AM – 1:00 PM</span>
                    <span className="text-sage-300">Evening: 5:00 PM – 8:30 PM</span>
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
