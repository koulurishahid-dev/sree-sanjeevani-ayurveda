"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Calendar, Menu, X, Globe, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/doctor", label: t.nav.doctor },
    { href: "/services", label: t.nav.services },
    { href: "/blog", label: t.nav.blog },
    { href: "/videos", label: t.nav.videos },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Top Banner: Deep Forest Green with Crisp White & Mint text */}
      <div className="bg-forest-950 text-white text-xs py-2 px-4 border-b border-forest-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-emerald-100">
              Nellore Clinic: Mon–Sat 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM | Sun Morning
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="tel:+919440285678"
              className="text-white hover:text-emerald-300 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 94402 85678</span>
            </a>
            <div className="flex items-center gap-1 border-l border-forest-800 pl-3">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <button
                onClick={() => setLanguage("en")}
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                  language === "en" ? "bg-emerald-600 text-white" : "text-emerald-200 hover:text-white"
                }`}
              >
                EN
              </button>
              <span className="text-forest-700">/</span>
              <button
                onClick={() => setLanguage("te")}
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                  language === "te" ? "bg-emerald-600 text-white" : "text-emerald-200 hover:text-white"
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header: Crisp White with Subtle Emerald Border */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand in Radiant Green & White */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-emerald group-hover:scale-105 transition-transform duration-200 border-2 border-emerald-500">
                <span className="text-2xl font-bold font-heading">శ్రీ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold font-heading text-forest-950 leading-tight">
                  Sree Sanjeevani
                </span>
                <span className="text-xs sm:text-xs text-emerald-700 font-semibold tracking-wide">
                  Ayurvedha Vaidyalayam • Dr. Jamal Khan
                </span>
                <span className="text-[10px] text-forest-700 font-bold uppercase tracking-wider">
                  Kerala Panchakarma Chikitsa • Nellore
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive(link.href)
                      ? "text-emerald-800 bg-emerald-50 border border-emerald-200/80 shadow-xs"
                      : "text-forest-900 hover:text-emerald-700 hover:bg-forest-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Action */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-emerald hover:shadow-lg transition-all duration-200 border border-emerald-400/30"
              >
                <Calendar className="w-4 h-4 text-emerald-200" />
                <span>{t.nav.book}</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/book"
                className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-sm sm:hidden"
              >
                {t.nav.book}
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-forest-900 hover:bg-forest-50 border border-emerald-100 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-forest-900" /> : <Menu className="w-6 h-6 text-forest-900" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-emerald-100 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100 mb-2">
              <span className="text-xs font-bold text-forest-900 uppercase tracking-wider">Language / భాష:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold ${
                    language === "en" ? "bg-emerald-600 text-white" : "bg-forest-50 text-forest-800 border border-emerald-100"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("te")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold ${
                    language === "te" ? "bg-emerald-600 text-white" : "bg-forest-50 text-forest-800 border border-emerald-100"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                  isActive(link.href)
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-forest-900 hover:bg-forest-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-emerald-100 space-y-2">
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-emerald"
              >
                <Calendar className="w-4 h-4 text-emerald-200" />
                <span>{t.nav.book}</span>
              </Link>
              <a
                href="tel:+919440285678"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-emerald-600 text-emerald-700 font-bold text-sm hover:bg-emerald-50"
              >
                <Phone className="w-4 h-4" />
                <span>Call Clinic: +91 94402 85678</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
