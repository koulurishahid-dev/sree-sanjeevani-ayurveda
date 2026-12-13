"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Calendar, Menu, X, Globe, Clock, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
      {/* Top Utility Bar: Deep Forest Green (#064E3B) with verified hours & phone */}
      <div className="bg-forest-900 text-white text-xs py-2 px-4 border-b border-forest-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-mint-300 shrink-0" />
            <span className="font-medium text-emerald-100">
              <strong className="text-white">Consulting Hours:</strong> Mon–Sat 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM | Sun 9:30 AM – 1:00 PM
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto sm:ml-0">
            <a
              href="tel:+919440285678"
              className="text-emerald-100 hover:text-white transition-colors flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-mint-300 rounded"
              aria-label="Call Sree Sanjeevani Ayurveda Clinic at +91 94402 85678"
            >
              <Phone className="w-3.5 h-3.5 text-mint-300" />
              <span>+91 94402 85678</span>
            </a>

            <div className="flex items-center gap-1 border-l border-forest-700 pl-3">
              <Globe className="w-3.5 h-3.5 text-mint-300" />
              <button
                onClick={() => setLanguage("en")}
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${
                  language === "en" ? "bg-emerald-600 text-white" : "text-emerald-200 hover:text-white"
                }`}
                aria-label="Switch language to English"
              >
                EN
              </button>
              <span className="text-forest-600">/</span>
              <button
                onClick={() => setLanguage("te")}
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${
                  language === "te" ? "bg-emerald-600 text-white" : "text-emerald-200 hover:text-white"
                }`}
                aria-label="Switch language to Telugu"
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header: Sticky on Desktop */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-ivory-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2">
            {/* Logo and Brand (Proper vertical alignment, zero clipping) */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-white p-0.5 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 border border-ivory-300 shrink-0 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <span className="text-base sm:text-lg font-bold font-heading text-forest-900 leading-snug truncate">
                  Sree Sanjeevani
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold tracking-normal leading-tight truncate">
                  Ayurvedha Vaidyalayam • Dr. Jamal Khan
                </span>
                <span className="text-[9px] text-forest-700 font-bold uppercase tracking-wider leading-tight">
                  Kerala Panchakarma Chikitsa • Nellore
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Clear, evenly spaced, readable) */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all ${
                    isActive(link.href)
                      ? "text-forest-900 bg-forest-50 border border-emerald-200 shadow-xs font-bold"
                      : "text-forest-800 hover:text-emerald-700 hover:bg-ivory-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Appointment CTA Button (Prominent without overcrowding) */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs xl:text-sm font-bold shadow-emerald hover:shadow-lg transition-all duration-200 border border-emerald-500 hover:scale-102"
              >
                <Calendar className="w-4 h-4 text-mint-200 shrink-0" />
                <span>{t.nav.book}</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/book"
                className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-sm sm:hidden"
              >
                {t.nav.book}
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-forest-900 hover:bg-ivory-100 border border-ivory-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-forest-900" /> : <Menu className="w-5 h-5 text-forest-900" />}
              </button>
            </div>
          </div>
        </div>

        {/* Compact, Accessible Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-ivory-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200 mb-2">
              <span className="text-xs font-bold text-forest-900 uppercase tracking-wider">
                Language / భాష:
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition-colors ${
                    language === "en"
                      ? "bg-forest-900 text-white"
                      : "bg-ivory-100 text-forest-800 border border-ivory-200"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("te")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition-colors ${
                    language === "te"
                      ? "bg-forest-900 text-white"
                      : "bg-ivory-100 text-forest-800 border border-ivory-200"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-forest-900 text-white font-bold"
                      : "text-forest-900 hover:bg-forest-50"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-ivory-200 space-y-2">
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-emerald"
              >
                <Calendar className="w-4 h-4 text-mint-200" />
                <span>{t.nav.book}</span>
              </Link>
              <a
                href="tel:+919440285678"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-forest-800 text-forest-900 font-bold text-sm hover:bg-forest-50"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call Clinic: +91 94402 85678</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
