"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ShieldCheck, HeartPulse, Instagram } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BotanicalMotif from "@/components/ui/BotanicalMotif";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white border-t border-turmeric-500/20 pt-16 pb-12">
      <BotanicalMotif
        variant="leaf"
        className="hidden lg:block absolute top-6 right-8 w-44 h-44 text-turmeric-400/5 pointer-events-none"
      />
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-forest-900">
          {/* Column 1: Clinic Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white p-0.5 flex items-center justify-center border border-turmeric-500/50 shadow-sm shrink-0 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-xl text-white leading-tight">
                  Sree Sanjeevani
                </h3>
                <p className="text-sm text-turmeric-300 font-medium">
                  Ayurvedha Vaidyalayam · Nellore
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory-200/90 leading-relaxed">
              Authentic Kerala Panchakarma and classical Ayurvedic care in Nellore under Dr. Khaja Mastan, B.A.M.S. Jamal Khan&apos;s treatments are also available in this hospital.
            </p>
            <div className="pt-1 text-sm text-ivory-200 space-y-1.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span>B.A.M.S. Registered Physician</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span>Nadi Pariksha &amp; Panchakarma</span>
              </div>
            </div>
          </div>

          {/* Column 2: Explore Clinic */}
          <div>
            <h4 className="font-heading font-semibold text-base text-turmeric-300 mb-4 tracking-wide">
              Explore Clinic
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  About the Clinic
                </Link>
              </li>
              <li>
                <Link href="/doctor" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Meet Dr. Khaja Mastan
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Treatments &amp; Panchakarma
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Ayurvedic Health Blog
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Videos &amp; Health Tips
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Key Therapies */}
          <div>
            <h4 className="font-heading font-semibold text-base text-turmeric-300 mb-4 tracking-wide">
              Key Therapies
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/kerala-panchakarma-chikitsa" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Kerala Panchakarma
                </Link>
              </li>
              <li>
                <Link href="/services/shirodhara-therapy" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Shirodhara (Stress &amp; Sleep)
                </Link>
              </li>
              <li>
                <Link href="/services/abhyanga-swedana" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Abhyanga &amp; Swedana
                </Link>
              </li>
              <li>
                <Link href="/services/kizhi-potli-massage" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Elakizhi &amp; Podikizhi
                </Link>
              </li>
              <li>
                <Link href="/services/kati-vasti-spine-care" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Kati Vasti &amp; Spine Care
                </Link>
              </li>
              <li>
                <Link href="/services/janu-vasti-arthritis-care" className="text-ivory-200/85 hover:text-white hover:underline transition-colors">
                  Janu Vasti &amp; Joint Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div>
            <h4 className="font-heading font-semibold text-base text-turmeric-300 mb-4 tracking-wide">
              Visit &amp; Connect
            </h4>
            <div className="space-y-3 text-sm text-ivory-200/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-turmeric-400 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  15/02/12, James Garden, Beside Navata Transport, Near Atmakur Bus Stand, Nellore Bazar, AP 524001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-turmeric-400 shrink-0" />
                <a href="tel:+917075649399" className="hover:text-turmeric-300 font-semibold">
                  +91 70756 49399
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-turmeric-400 shrink-0" />
                <a href="mailto:care@sreesanjeevani.in" className="hover:text-turmeric-300">
                  care@sreesanjeevani.in
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-turmeric-400 shrink-0" />
                <a
                  href="https://www.instagram.com/sreesanjveevaniayurveda/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-turmeric-300 font-medium transition-colors"
                >
                  @sreesanjveevaniayurveda
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-forest-900">
                <Clock className="w-4 h-4 text-turmeric-400 shrink-0 mt-1" />
                <div className="text-sm space-y-0.5">
                  <div>Mon – Sat: 9:00 AM – 10:00 PM</div>
                  <div>Sunday: 9:00 AM – 10:30 PM</div>
                  <div className="text-turmeric-300/90 text-xs">Open 24 Hours on Google Maps</div>
                  <div className="text-ivory-200/75 text-xs">On-site parking · Cash accepted</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Legal & Ethical Commitment Strip */}
        <div className="py-5 border-b border-forest-900 text-sm text-ivory-200/80 leading-relaxed">
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom Bar (no public Admin Access link) */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-ivory-200/75 gap-4">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.termsConditions}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
