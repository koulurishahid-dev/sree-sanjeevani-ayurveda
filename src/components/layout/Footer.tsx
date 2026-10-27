"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck, HeartPulse, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-900 text-ivory-100 border-t border-forest-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-forest-800">
          {/* Column 1: Clinic Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest-700 text-gold-400 flex items-center justify-center font-bold text-xl border border-forest-600">
                శ్రీ
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-ivory-50 leading-tight">
                  Sree Sanjeevani
                </h3>
                <p className="text-xs text-gold-300 font-medium">
                  Ayurvedha Vaidyalayam • Nellore
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory-200 leading-relaxed">
              Authentic Kerala Panchakarma Chikitsa and classical Ayurvedic healthcare in Nellore, Andhra Pradesh under the clinical guidance of Dr. Jamal Khan.
            </p>
            <div className="pt-2 text-xs text-sage-300 space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                <span>B.A.M.S. Certified Ayurvedic Physician</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Nadi Pariksha & Classical Panchakarma</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-base text-gold-300 mb-4 tracking-wide uppercase text-xs">
              Explore Clinic
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  About the Clinic & Heritage
                </Link>
              </li>
              <li>
                <Link href="/doctor" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Meet Dr. Jamal Khan
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Panchakarma & Treatments
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Ayurvedic Health Blog
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Video Guides & Health Tips
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Schedule Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Treatments */}
          <div>
            <h4 className="font-heading font-semibold text-base text-gold-300 mb-4 tracking-wide uppercase text-xs">
              Key Therapies
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/kerala-panchakarma-chikitsa" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Kerala Panchakarma Chikitsa
                </Link>
              </li>
              <li>
                <Link href="/services/shirodhara-therapy" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Shirodhara (Stress & Sleep)
                </Link>
              </li>
              <li>
                <Link href="/services/abhyanga-swedana" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Abhyanga & Swedana (Herbal Steam)
                </Link>
              </li>
              <li>
                <Link href="/services/kizhi-potli-massage" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Elakizhi & Podikizhi (Pain Relief)
                </Link>
              </li>
              <li>
                <Link href="/services/kati-vasti-spine-care" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Kati Vasti & Spine Care
                </Link>
              </li>
              <li>
                <Link href="/services/skin-and-lifestyle-consultation" className="text-ivory-200 hover:text-gold-300 transition-colors">
                  Skin & Lifestyle Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div>
            <h4 className="font-heading font-semibold text-base text-gold-300 mb-4 tracking-wide uppercase text-xs">
              Visiting Hours & Address
            </h4>
            <div className="space-y-3 text-sm text-ivory-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Opp. Children's Park, Trunk Road, Nellore, Andhra Pradesh 524001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+919440285678" className="hover:text-gold-300">
                  +91 94402 85678
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>care@sreesanjeevani.in</span>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-forest-800">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <div className="font-semibold text-ivory-100">Mon – Sat:</div>
                  <div>9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM</div>
                  <div className="font-semibold text-ivory-100 mt-1">Sunday:</div>
                  <div>9:30 AM – 1:00 PM (Morning Only)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ethical Healthcare Disclaimer */}
        <div className="py-6 border-b border-forest-800 text-xs text-sage-200 leading-relaxed space-y-2">
          <p className="font-semibold text-gold-300 uppercase tracking-wider text-[11px]">
            Statutory Healthcare Notice & Ethical Commitment:
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-sage-300 gap-4">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gold-300 transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link href="/terms" className="hover:text-gold-300 transition-colors">
              {t.footer.termsConditions}
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>{t.footer.adminPortal}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
