"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Phone,
  MessageCircle,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
  HeartPulse,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppLink } from "@/lib/utils";

import BotanicalMotif from "@/components/ui/BotanicalMotif";

export default function HeroSection() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppLink(
    "919440285678",
    "Namaste Dr. Jamal Khan, I would like to book an appointment for an Ayurvedic consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  return (
    <section className="relative overflow-hidden bg-forest-900 text-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-earth-700/40">
      {/* Subtle restrained pattern & mandala line motif */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E0A526_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
      <BotanicalMotif
        variant="mandala"
        className="hidden lg:block absolute -top-20 -right-20 w-96 h-96 text-turmeric-400/15 pointer-events-none"
      />
      <BotanicalMotif
        variant="leaf"
        className="hidden md:block absolute -bottom-10 -left-10 w-56 h-56 text-turmeric-400/10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Essential Clinic Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-950/60 border border-turmeric-500/40 text-turmeric-300 text-xs sm:text-sm font-semibold shadow-inner">
              <span className="w-2 h-2 rounded-full bg-turmeric-400 animate-pulse" />
              <span>Authentic Kerala Panchakarma in Nellore</span>
            </div>

            {/* Main Heading with Turmeric Gold Highlights */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight leading-tight">
              Ancient Ayurvedic Wisdom for{" "}
              <span className="text-turmeric-400 underline decoration-turmeric-400/50 decoration-wavy">
                Natural Wellness
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-ivory-200/90 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Experience genuine Kerala Panchakarma bio-cleansing, therapeutic pulse assessment (Nadi Pariksha), and time-tested herbal treatments customized to your constitution under Dr. Jamal Khan at Sree Sanjeevani Ayurvedha Vaidyalayam.
            </p>

            {/* Three Trust Indicators for Genuine Clinic Practices */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-left">
              <div className="flex items-center gap-2 bg-forest-950/50 border border-turmeric-500/25 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span className="text-xs text-white font-semibold">Classical Nadi Pariksha</span>
              </div>
              <div className="flex items-center gap-2 bg-forest-950/50 border border-turmeric-500/25 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span className="text-xs text-white font-semibold">Kerala Panchakarma</span>
              </div>
              <div className="flex items-center gap-2 bg-forest-950/50 border border-turmeric-500/25 p-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span className="text-xs text-white font-semibold">Online &amp; In-Clinic Visits</span>
              </div>
            </div>

            {/* Three CTAs: Primary, Secondary, Tertiary */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-3">
              {/* Primary CTA */}
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-extrabold text-sm shadow-turmeric transition-all duration-200 border border-turmeric-300/60 hover:scale-[1.02]"
              >
                <Calendar className="w-4 h-4 text-forest-950" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </Link>

              {/* Secondary CTA */}
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest-800 hover:bg-forest-750 text-white font-bold text-sm border border-emerald-500/40 hover:border-emerald-400 transition-colors"
              >
                <span>Explore Treatments</span>
              </Link>

              {/* Tertiary CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-sm border border-emerald-400/30 transition-colors"
                aria-label="Chat with Sree Sanjeevani clinic on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-mint-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Verification and Registration Note */}
            <div className="pt-2 text-xs text-emerald-200/90 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-mint-300" />
                <span>Dr. Jamal Khan • B.A.M.S. Registered Ayurvedic Practitioner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-mint-300" />
                <span>Nellore, Andhra Pradesh</span>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Visual & Verified Doctor Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden bg-forest-950 border-2 border-emerald-500/30 shadow-2xl">
                {/* Relevant Ayurveda Treatment & Clinic Photograph */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80"
                    alt="Traditional Kerala Ayurvedic therapy medicated oils and brass vessel in Nellore clinic"
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-103"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />

                  {/* Doctor Info Card Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-ivory-300 shadow-lg text-forest-950">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-wider">
                          Chief Ayurvedic Physician
                        </div>
                        <div className="text-base font-bold font-heading text-forest-900 truncate">
                          Dr. Jamal Khan
                        </div>
                        <div className="text-xs text-emerald-800 font-semibold truncate">
                          B.A.M.S. • Kerala Panchakarma Chikitsa
                        </div>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-forest-900 border border-emerald-500 flex items-center justify-center text-mint-300 font-heading font-bold text-lg shadow-sm shrink-0">
                        వై
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verified Location & Hours Detail Footer */}
                <div className="p-4 bg-forest-950 text-xs space-y-2.5">
                  <div className="flex items-start gap-2 text-emerald-100">
                    <MapPin className="w-4 h-4 text-mint-300 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Clinic Location:</strong> Trunk Road, Opp. Children&apos;s Park, Near Old Bus Stand, Nellore 524001, AP.
                    </span>
                  </div>

                  <div className="flex items-start gap-2 pt-2 border-t border-forest-800 text-emerald-100">
                    <Clock className="w-4 h-4 text-mint-300 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 text-[11px]">
                      <div>
                        <strong className="text-white">Mon – Sat:</strong> 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM
                      </div>
                      <div>
                        <strong className="text-white">Sunday:</strong> 9:30 AM – 1:00 PM (Morning Consultation)
                      </div>
                    </div>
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
