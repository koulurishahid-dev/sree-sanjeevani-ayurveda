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
      {/* Top Notification / Emergency & Timing Bar */}
      <div className="bg-forest-900 text-ivory-100 text-xs py-2 px-4 border-b border-forest-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium">
              Nellore Clinic: Mon–Sat 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM | Sun Morning
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="tel:+919440285678"
              className="hover:text-gold-300 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>+91 94402 85678</span>
            </a>
            <div className="flex items-center gap-1 border-l border-forest-700 pl-3">
              <Globe className="w-3.5 h-3.5 text-gold-400" />
              <button
                onClick={() => setLanguage("en")}
                className={`px-1.5 py-0.5 rounded ${
                  language === "en" ? "bg-forest-700 text-gold-300 font-semibold" : "text-ivory-200 hover:text-white"
                }`}
              >
                EN
              </button>
              <span className="text-forest-600">/</span>
              <button
                onClick={() => setLanguage("te")}
                className={`px-1.5 py-0.5 rounded ${
                  language === "te" ? "bg-forest-700 text-gold-300 font-semibold" : "text-ivory-200 hover:text-white"
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-ivory-50/95 backdrop-blur-md border-b border-ivory-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-forest-600 text-gold-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 border border-forest-500">
                <span className="text-2xl font-bold font-heading">శ్రీ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold font-heading text-forest-900 leading-tight">
                  Sree Sanjeevani
                </span>
                <span className="text-xs sm:text-xs text-sage-800 font-medium tracking-wide">
                  Ayurvedha Vaidyalayam • Dr. Jamal Khan
                </span>
                <span className="text-[10px] text-forest-500 font-semibold uppercase tracking-wider">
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
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-forest-700 bg-sage-100 font-semibold"
                      : "text-forest-800 hover:text-forest-600 hover:bg-ivory-200"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-600 text-ivory-50 hover:bg-forest-700 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 border border-gold-400/30"
              >
                <Calendar className="w-4 h-4 text-gold-400" />
                <span>{t.nav.book}</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/book"
                className="px-3 py-1.5 rounded-full bg-forest-600 text-ivory-50 text-xs font-semibold shadow-sm sm:hidden"
              >
                {t.nav.book}
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-forest-800 hover:bg-ivory-200 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-forest-900" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-ivory-50 border-b border-ivory-300 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200 mb-2">
              <span className="text-xs font-semibold text-sage-800 uppercase tracking-wider">Language / భాష:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 text-xs rounded-md ${
                    language === "en" ? "bg-forest-600 text-white font-bold" : "bg-ivory-200 text-forest-800"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("te")}
                  className={`px-3 py-1 text-xs rounded-md ${
                    language === "te" ? "bg-forest-600 text-white font-bold" : "bg-ivory-200 text-forest-800"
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
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(link.href)
                    ? "bg-forest-600 text-ivory-50 font-semibold"
                    : "text-forest-900 hover:bg-ivory-200"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-ivory-200 space-y-2">
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-forest-600 text-ivory-50 font-semibold text-sm shadow-md"
              >
                <Calendar className="w-4 h-4 text-gold-400" />
                <span>{t.nav.book}</span>
              </Link>
              <a
                href="tel:+919440285678"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-forest-600 text-forest-700 font-semibold text-sm hover:bg-forest-50"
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
