"use client";

import React, { useState } from "react";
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
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppLink } from "@/lib/utils";

function LotusDivider() {
  return (
    <div aria-hidden="true" className="flex items-center gap-2 mb-4">
      <span className="h-px w-6 bg-[#C8901E]/60" />
      <svg width="20" height="12" viewBox="0 0 24 14" fill="none">
        <path
          d="M12 1.5C13.8 4.8 14.5 7.5 12 11.5C9.5 7.5 10.2 4.8 12 1.5Z"
          stroke="#E5B94C"
          strokeWidth="1.1"
          fill="#C8901E"
          fillOpacity="0.25"
        />
        <path
          d="M12 11.5C15.5 9.2 18.2 6.8 19.2 4.2C16.2 4.8 13.8 7.5 12 11.5Z"
          stroke="#C8901E"
          strokeWidth="0.95"
        />
        <path
          d="M12 11.5C8.5 9.2 5.8 6.8 4.8 4.2C7.8 4.8 10.2 7.5 12 11.5Z"
          stroke="#C8901E"
          strokeWidth="0.95"
        />
      </svg>
      <span className="h-px w-10 bg-gradient-to-r from-[#C8901E]/60 to-transparent" />
    </div>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [openSection, setOpenSection] = useState<"explore" | "therapies" | null>(null);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppLink(
    "917075649399",
    "Namaste, I would like to book an appointment at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  const toggleSection = (sec: "explore" | "therapies") => {
    setOpenSection((prev) => (prev === sec ? null : sec));
  };

  return (
    <footer className="ayur-temple-footer relative overflow-hidden bg-[#173524] text-[#F4EBD9] pt-0 pb-10">
      {/* Top Edge: Gold Creeper-Vine / Temple-Arch Border with Center Brass Lamp (Nilavilakku) */}
      <div className="relative w-full h-14 flex items-end justify-center overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 56"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Gentle gold creeper-vine arches */}
          <path
            d="M0 44 Q75 26 150 44 T300 44 T450 44 Q525 22 570 36 M630 36 Q675 22 750 44 T900 44 T1050 44 T1200 44"
            stroke="#C8901E"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M0 50 Q100 42 200 50 T400 50 T565 44 M635 44 Q800 50 1000 50 T1200 50"
            stroke="#8C6A2F"
            strokeWidth="0.9"
            fill="none"
            opacity="0.55"
          />
          {/* Tiny gold vine leaf buds */}
          {[150, 300, 450, 750, 900, 1050].map((x) => (
            <g key={x} transform={`translate(${x}, 40)`}>
              <path
                d="M0 -8 Q5 -3 0 2 Q-5 -3 0 -8Z"
                fill="#C8901E"
                opacity="0.55"
              />
            </g>
          ))}
        </svg>

        {/* Center Kerala Brass Lamp (Nilavilakku) with Flickering Flame */}
        <div
          aria-hidden="true"
          className="relative z-10 flex flex-col items-center justify-end pb-0.5"
        >
          <svg width="56" height="54" viewBox="0 0 56 54" fill="none">
            {/* Soft warm glow */}
            <circle cx="28" cy="14" r="11" fill="#C8901E" fillOpacity="0.22" className="ayur-lamp-flame" />
            {/* Flickering flame */}
            <path
              d="M28 4C31.2 9.5 32.5 13 28 18.5C23.5 13 24.8 9.5 28 4Z"
              fill="#F2C85B"
              className="ayur-lamp-flame"
            />
            <path
              d="M28 8.5C29.8 11.5 30.2 13.8 28 16.5C25.8 13.8 26.2 11.5 28 8.5Z"
              fill="#FFF6D6"
              className="ayur-lamp-flame"
            />
            {/* Brass lamp oil bowl */}
            <path
              d="M14 21C16 26.5 21.5 28.5 28 28.5C34.5 28.5 40 26.5 42 21H14Z"
              fill="#C8901E"
              stroke="#E5B94C"
              strokeWidth="0.9"
            />
            {/* Stem & ornate collars */}
            <rect x="26" y="28.5" width="4" height="16" rx="1.5" fill="#C8901E" />
            <ellipse cx="28" cy="36" rx="6" ry="2" fill="#E5B94C" />
            {/* Base */}
            <path
              d="M18 49C19 45.5 23 44 28 44C33 44 37 45.5 38 49H18Z"
              fill="#C8901E"
              stroke="#E5B94C"
              strokeWidth="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Faint Rotating Mandala Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        fill="none"
        className="ayur-mandala-spin pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-[0.045]"
      >
        <circle cx="210" cy="210" r="196" stroke="#C8901E" strokeWidth="1" />
        <circle cx="210" cy="210" r="150" stroke="#F4EBD9" strokeWidth="0.9" strokeDasharray="4 6" />
        <circle cx="210" cy="210" r="98" stroke="#C8901E" strokeWidth="1" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 22.5} 210 210)`}
            d="M210 30 Q226 88 210 124 Q194 88 210 30Z"
            stroke="#C8901E"
            strokeWidth="0.9"
          />
        ))}
      </svg>

      {/* Fine Line Art: Tulsi & Neem Leaves in Corners */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden sm:block absolute bottom-8 left-4 w-28 h-28 opacity-[0.14]"
      >
        <path d="M16 108C26 68 56 36 102 18" stroke="#C8901E" strokeWidth="1.2" />
        <path d="M38 78C26 62 28 48 44 46C48 60 44 72 38 78Z" stroke="#E5B94C" strokeWidth="1" />
        <path d="M58 58C48 40 54 26 70 28C72 42 66 54 58 58Z" stroke="#E5B94C" strokeWidth="1" />
        <path d="M46 72C64 62 78 66 78 82C64 84 52 78 46 72Z" stroke="#E5B94C" strokeWidth="1" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden sm:block absolute top-14 right-4 w-28 h-28 opacity-[0.14] scale-x-[-1]"
      >
        <path d="M16 108C26 68 56 36 102 18" stroke="#C8901E" strokeWidth="1.2" />
        <path d="M38 78C26 62 28 48 44 46C48 60 44 72 38 78Z" stroke="#E5B94C" strokeWidth="1" />
        <path d="M58 58C48 40 54 26 70 28C72 42 66 54 58 58Z" stroke="#E5B94C" strokeWidth="1" />
        <path d="M46 72C64 62 78 66 78 82C64 84 52 78 46 72Z" stroke="#E5B94C" strokeWidth="1" />
      </svg>

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-6">
        {/* Shloka + Book Appointment & WhatsApp Buttons */}
        <div className="text-center max-w-2xl mx-auto pb-10 mb-10 border-b border-[#C8901E]/25 space-y-4">
          <div className="space-y-1.5">
            <p
              lang="sa"
              className="font-heading text-xl sm:text-3xl font-semibold text-[#E5B94C] tracking-wide leading-relaxed"
            >
              सर्वे भवन्तु सुखिनः, सर्वे सन्तु निरामयाः
            </p>
            <p className="text-sm sm:text-base text-[#F4EBD9]/85 italic">
              May all be happy, may all be free from illness
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/book"
              className="ayur-btn-gold w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 rounded-full font-semibold text-sm sm:text-base"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ayur-btn-outline w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-full font-semibold text-sm sm:text-base"
            >
              <MessageCircle className="w-4 h-4 text-[#E5B94C]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main Columns (Mobile: stacked with collapsible link columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#C8901E]/25">
          {/* Column 1: Brand with Round Gold Lotus Logo Frame */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              {/* Round Gold Lotus Frame */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 80"
                  fill="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <circle cx="40" cy="40" r="37" stroke="#C8901E" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
                  <circle cx="40" cy="40" r="31" stroke="#E5B94C" strokeWidth="1.2" />
                  {Array.from({ length: 12 }).map((_, i) => (
                    <path
                      key={i}
                      transform={`rotate(${i * 30} 40 40)`}
                      d="M40 3 Q44 8 40 11 Q36 8 40 3Z"
                      fill="#C8901E"
                      opacity="0.75"
                    />
                  ))}
                </svg>
                <div className="w-12 h-12 rounded-full bg-[#FAF5EA] p-1 flex items-center justify-center overflow-hidden relative z-10 border border-[#C8901E]/70">
                  <Image
                    src="/logo.png"
                    alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
                    width={44}
                    height={44}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="font-heading font-semibold text-2xl text-[#FAF5EA] leading-tight">
                  Sree Sanjeevani
                </h3>
                <p className="text-xs sm:text-sm text-[#E5B94C] font-medium">
                  Ayurvedha Vaidyalayam · Nellore
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F4EBD9]/85 leading-relaxed max-w-sm">
              Authentic Keraliya Panchakarma and classical Ayurvedic care in Nellore under Dr. K. Khaja Mastan, B.A.M.S. Jamal Khan&apos;s treatments are also available in this hospital.
            </p>

            <div className="flex flex-col gap-1.5 text-sm text-[#F4EBD9]/90">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E5B94C] shrink-0" />
                <span>3rd Generation Herbal Practitioner</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[#E5B94C] shrink-0" />
                <span>Nadi Pariksha &amp; Keraliya Panchakarma</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/sreesanjveevaniayurveda/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C8901E]/45 bg-[#112619]/70 hover:border-[#E5B94C] hover:text-[#E5B94C] text-xs font-medium text-[#F4EBD9] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E5B94C]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@khajamastan966"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C8901E]/45 bg-[#112619]/70 hover:border-[#E5B94C] hover:text-[#E5B94C] text-xs font-medium text-[#F4EBD9] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5 text-[#E5B94C]" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Clinic (Collapsible on mobile) */}
          <div className="lg:col-span-2 border-t border-[#C8901E]/20 pt-4 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("explore")}
              aria-expanded={openSection === "explore"}
              className="md:hidden w-full flex items-center justify-between text-left py-1"
            >
              <span className="font-heading font-semibold text-lg text-[#E5B94C]">
                Explore Clinic
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#E5B94C] transition-transform ${
                  openSection === "explore" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className="hidden md:block">
              <h4 className="font-heading font-semibold text-lg text-[#E5B94C] mb-1.5 tracking-wide">
                Explore Clinic
              </h4>
              <LotusDivider />
            </div>

            <ul
              className={`space-y-2.5 text-sm mt-3 md:mt-0 ${
                openSection === "explore" ? "block" : "hidden md:block"
              }`}
            >
              <li>
                <Link href="/about" className="ayur-footer-link">
                  About the Clinic
                </Link>
              </li>
              <li>
                <Link href="/doctor" className="ayur-footer-link">
                  Meet Dr. Khaja Mastan
                </Link>
              </li>
              <li>
                <Link href="/services" className="ayur-footer-link">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/blog" className="ayur-footer-link">
                  Health Blog
                </Link>
              </li>
              <li>
                <Link href="/videos" className="ayur-footer-link">
                  Videos &amp; Tips
                </Link>
              </li>
              <li>
                <Link href="/book" className="ayur-footer-link">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Key Therapies (Collapsible on mobile) */}
          <div className="lg:col-span-2 border-t border-[#C8901E]/20 pt-4 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("therapies")}
              aria-expanded={openSection === "therapies"}
              className="md:hidden w-full flex items-center justify-between text-left py-1"
            >
              <span className="font-heading font-semibold text-lg text-[#E5B94C]">
                Key Therapies
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#E5B94C] transition-transform ${
                  openSection === "therapies" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className="hidden md:block">
              <h4 className="font-heading font-semibold text-lg text-[#E5B94C] mb-1.5 tracking-wide">
                Key Therapies
              </h4>
              <LotusDivider />
            </div>

            <ul
              className={`space-y-2.5 text-sm mt-3 md:mt-0 ${
                openSection === "therapies" ? "block" : "hidden md:block"
              }`}
            >
              <li>
                <Link href="/services/kerala-panchakarma-chikitsa" className="ayur-footer-link">
                  Keraliya Panchakarma
                </Link>
              </li>
              <li>
                <Link href="/services/shirodhara-therapy" className="ayur-footer-link">
                  Shirodhara
                </Link>
              </li>
              <li>
                <Link href="/services/abhyanga-swedana" className="ayur-footer-link">
                  Abhyanga &amp; Swedana
                </Link>
              </li>
              <li>
                <Link href="/services/kizhi-potli-massage" className="ayur-footer-link">
                  Elakizhi &amp; Podikizhi
                </Link>
              </li>
              <li>
                <Link href="/services/kati-vasti-spine-care" className="ayur-footer-link">
                  Kati Vasti &amp; Spine
                </Link>
              </li>
              <li>
                <Link href="/services/janu-vasti-arthritis-care" className="ayur-footer-link">
                  Janu Vasti &amp; Joints
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Visit & Connect (Contact icons inside thin gold circles) */}
          <div className="lg:col-span-4 border-t border-[#C8901E]/20 pt-4 md:border-0 md:pt-0 space-y-3">
            <div>
              <h4 className="font-heading font-semibold text-lg text-[#E5B94C] mb-1.5 tracking-wide">
                Visit &amp; Connect
              </h4>
              <LotusDivider />
            </div>

            <div className="space-y-3 text-sm text-[#F4EBD9]/90">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full border border-[#C8901E]/65 bg-[#112619]/70 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#E5B94C]" />
                </span>
                <span className="leading-relaxed">
                  15/02/12, James Garden, Beside Navata Transport, Near Atmakur Bus Stand, Nellore Bazar, AP 524001
                </span>
              </div>

              <a
                href="tel:+917075649399"
                className="flex items-center gap-3 group hover:text-[#E5B94C] transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#C8901E]/65 bg-[#112619]/70 group-hover:border-[#E5B94C] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#E5B94C]" />
                </span>
                <span className="font-semibold text-base">+91 70756 49399</span>
              </a>

              <a
                href="mailto:care@sreesanjeevani.in"
                className="flex items-center gap-3 group hover:text-[#E5B94C] transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#C8901E]/65 bg-[#112619]/70 group-hover:border-[#E5B94C] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#E5B94C]" />
                </span>
                <span>care@sreesanjeevani.in</span>
              </a>

              <div className="flex items-start gap-3 pt-1">
                <span className="w-8 h-8 rounded-full border border-[#C8901E]/65 bg-[#112619]/70 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-[#E5B94C]" />
                </span>
                <div className="text-xs sm:text-sm space-y-0.5">
                  <div>Mon – Sat: 9:00 AM – 10:00 PM</div>
                  <div>Sunday: 9:00 AM – 10:30 PM</div>
                  <div className="text-[#E5B94C]/90 text-xs">
                    Open 24 Hours on Google Maps · Parking &amp; Cash
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile tap-to-call button */}
            <a
              href="tel:+917075649399"
              className="md:hidden min-h-[48px] w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C8901E] text-[#173524] font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Tap to Call: +91 70756 49399</span>
            </a>
          </div>
        </div>

        {/* Legal & Ethical Commitment Strip */}
        <div className="py-4 border-b border-[#C8901E]/20 text-xs sm:text-sm text-[#F4EBD9]/75 leading-relaxed text-center">
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#F4EBD9]/75 gap-3">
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
