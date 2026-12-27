"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  HeartPulse,
  Instagram,
  Youtube,
  Calendar,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BotanicalMotif from "@/components/ui/BotanicalMotif";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white border-t border-[#C8901E]/50 pt-12 pb-10">
      <BotanicalMotif
        variant="mandala"
        className="hidden lg:block absolute -top-24 -right-24 w-72 h-72 text-[#C8901E]/[0.06] pointer-events-none"
      />
      <BotanicalMotif
        variant="leaf"
        className="hidden lg:block absolute bottom-12 left-6 w-36 h-36 text-[#C8901E]/[0.05] pointer-events-none"
      />

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Appointment Banner */}
        <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-[#162D1F]/90 border border-[#C8901E]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B94C]">
              Sree Sanjeevani · Est. 2008
            </p>
            <h3 className="font-heading text-2xl sm:text-[1.65rem] font-semibold text-[#FAF5EA] leading-snug">
              Calm, Classical Keraliya Panchakarma in Nellore
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/book"
              className="ayur-btn-gold min-h-[46px] inline-flex items-center gap-2 px-6 rounded-full font-semibold text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <a
              href="tel:+917075649399"
              className="ayur-btn-outline min-h-[46px] inline-flex items-center gap-2 px-5 rounded-full font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-[#C8901E]" />
              <span>+91 70756 49399</span>
            </a>
          </div>
        </div>

        {/* Balanced 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#C8901E]/20">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF5EA] p-0.5 flex items-center justify-center border border-[#C8901E]/60 shadow-sm shrink-0 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading font-semibold text-xl text-[#FAF5EA] leading-tight">
                  Sree Sanjeevani
                </h3>
                <p className="text-xs sm:text-sm text-[#E5B94C] font-medium whitespace-nowrap">
                  Ayurvedha Vaidyalayam · Nellore
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F4EBD9]/85 leading-relaxed max-w-sm">
              Authentic Keraliya Panchakarma and classical Ayurvedic care in Nellore under Dr. Khaja Mastan, B.A.M.S. Jamal Khan&apos;s treatments are also available in this hospital.
            </p>

            <div className="flex flex-col gap-1.5 text-sm text-[#F4EBD9]/90">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8901E] shrink-0" />
                <span>B.A.M.S. Registered Physician</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[#C8901E] shrink-0" />
                <span>Nadi Pariksha &amp; Panchakarma</span>
              </div>
            </div>

            {/* Social Pills side-by-side */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/sreesanjveevaniayurveda/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C8901E]/40 bg-[#162D1F]/80 hover:border-[#C8901E] hover:bg-[#C8901E]/15 text-xs font-medium text-[#F4EBD9] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E5B94C]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@khajamastan966"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C8901E]/40 bg-[#162D1F]/80 hover:border-[#C8901E] hover:bg-[#C8901E]/15 text-xs font-medium text-[#F4EBD9] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5 text-[#E5B94C]" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Explore Column (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-base text-[#E5B94C] mb-4 tracking-wide">
              Explore Clinic
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  About the Clinic
                </Link>
              </li>
              <li>
                <Link href="/doctor" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Meet Dr. Khaja Mastan
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Health Blog
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Videos &amp; Tips
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Therapies Column (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-base text-[#E5B94C] mb-4 tracking-wide">
              Key Therapies
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/kerala-panchakarma-chikitsa" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Keraliya Panchakarma
                </Link>
              </li>
              <li>
                <Link href="/services/shirodhara-therapy" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Shirodhara
                </Link>
              </li>
              <li>
                <Link href="/services/abhyanga-swedana" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Abhyanga &amp; Swedana
                </Link>
              </li>
              <li>
                <Link href="/services/kizhi-potli-massage" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Elakizhi &amp; Podikizhi
                </Link>
              </li>
              <li>
                <Link href="/services/kati-vasti-spine-care" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Kati Vasti &amp; Spine
                </Link>
              </li>
              <li>
                <Link href="/services/janu-vasti-arthritis-care" className="text-[#F4EBD9]/80 hover:text-white transition-colors">
                  Janu Vasti &amp; Joints
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Connect Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-heading font-semibold text-base text-[#E5B94C] tracking-wide">
              Visit &amp; Connect
            </h4>

            <div className="space-y-2.5 text-sm text-[#F4EBD9]/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8901E] shrink-0 mt-1" />
                <span className="leading-relaxed">
                  15/02/12, James Garden, Beside Navata Transport, Near Atmakur Bus Stand, Nellore Bazar, AP 524001
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="tel:+917075649399"
                  className="inline-flex items-center gap-2 hover:text-[#E5B94C] font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C8901E] shrink-0" />
                  <span>+91 70756 49399</span>
                </a>
                <a
                  href="mailto:care@sreesanjeevani.in"
                  className="inline-flex items-center gap-2 hover:text-[#E5B94C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C8901E] shrink-0" />
                  <span>care@sreesanjeevani.in</span>
                </a>
              </div>
            </div>

            {/* Clean Gold-Bordered Hours Card */}
            <div className="rounded-xl bg-[#162D1F]/85 border border-[#C8901E]/35 p-3.5 text-xs space-y-1">
              <div className="flex items-center gap-2 text-[#E5B94C] font-semibold mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>OPD Timings</span>
              </div>
              <div className="flex justify-between gap-2 text-[#F4EBD9]/90">
                <span>Mon – Sat</span>
                <span className="font-medium">9:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between gap-2 text-[#F4EBD9]/90">
                <span>Sunday</span>
                <span className="font-medium">9:00 AM – 10:30 PM</span>
              </div>
              <p className="text-[11px] text-[#F4EBD9]/65 pt-1 border-t border-[#C8901E]/20">
                Open 24 Hours on Google Maps · On-site parking · Cash accepted
              </p>
            </div>
          </div>
        </div>

        {/* Ethical Commitment Strip */}
        <div className="py-4 border-b border-[#C8901E]/20 text-xs sm:text-sm text-[#F4EBD9]/75 leading-relaxed text-center">
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#F4EBD9]/70 gap-3">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#E5B94C] transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link href="/terms" className="hover:text-[#E5B94C] transition-colors">
              {t.footer.termsConditions}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
