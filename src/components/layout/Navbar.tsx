"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Calendar,
  Menu,
  X,
  Globe,
  Clock,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // 5 primary nav items
  const primaryNavLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/doctor", label: t.nav.doctor },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
  ];

  // Secondary items under "More"
  const moreNavLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/videos", label: t.nav.videos },
  ];

  const allMobileLinks = [...primaryNavLinks, ...moreNavLinks];

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Slim Top Bar: Hours & Phone (hides smoothly on scroll) */}
      <div
        className={`bg-forest-950 text-white text-sm transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 py-0 opacity-0 border-b-0" : "max-h-20 py-2 px-4 opacity-100 border-b border-forest-900"
        }`}
      >
        <div className="max-w-site mx-auto flex items-center justify-between gap-x-3 text-xs sm:text-sm">
          <div className="hidden sm:flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-turmeric-400 shrink-0" />
            <span className="font-medium text-ivory-200">
              <strong className="text-white">OPD:</strong> Mon–Sat 9 AM–10 PM | Sun 9 AM–10:30 PM · Open 24 Hours on Google Maps
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 font-medium">
            <a
              href="tel:+917075649399"
              className="text-ivory-100 hover:text-turmeric-300 transition-colors flex items-center gap-1.5 rounded"
              aria-label="Call Sree Sanjeevani Ayurvedha Vaidyalayam at +91 70756 49399"
            >
              <Phone className="w-3.5 h-3.5 text-turmeric-400" />
              <span>+91 70756 49399</span>
            </a>

            <div className="flex items-center gap-1 border-l border-forest-800 pl-3">
              <Globe className="w-3.5 h-3.5 text-turmeric-400" />
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                  language === "en" ? "bg-turmeric-500 text-forest-950" : "text-ivory-200 hover:text-white"
                }`}
                aria-label="Switch language to English"
              >
                EN
              </button>
              <span className="text-forest-600">/</span>
              <button
                onClick={() => setLanguage("te")}
                lang="te"
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                  language === "te" ? "bg-turmeric-500 text-forest-950" : "text-ivory-200 hover:text-white"
                }`}
                aria-label="Switch language to Telugu"
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header: Transparent/soft on top, solid cream with shadow after 40px scroll */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md shadow-card border-b border-ivory-300"
            : "bg-ivory/80 backdrop-blur-sm border-b border-ivory-200/70"
        }`}
      >
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5 gap-3">
            {/* Logo and Brand */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white p-0.5 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200 border border-ivory-300 shrink-0 overflow-hidden">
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
                <span className="text-base sm:text-lg font-semibold font-heading text-ink-heading leading-tight truncate">
                  Sree Sanjeevani
                </span>
                <span className="text-xs text-forest-900 font-medium leading-tight truncate">
                  Ayurvedha Vaidyalayam · Nellore
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links: 5 primary + More dropdown */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
              {primaryNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-forest-900 bg-ivory-200 font-semibold"
                      : "text-ink-body hover:text-forest-900 hover:bg-ivory-200/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* More Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen(!moreOpen)}
                  aria-expanded={moreOpen}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    moreNavLinks.some((l) => isActive(l.href))
                      ? "text-forest-900 bg-ivory-200 font-semibold"
                      : "text-ink-body hover:text-forest-900 hover:bg-ivory-200/60"
                  }`}
                >
                  <span>{t.nav.more}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {moreOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-ivory-300 shadow-card p-1.5 z-50">
                    {moreNavLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive(link.href)
                            ? "bg-ivory-200 text-forest-900 font-semibold"
                            : "text-ink-body hover:bg-ivory-100 hover:text-forest-900"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Single Primary Book Appointment CTA */}
            <div className="hidden sm:flex items-center shrink-0">
              <Link
                href="/book"
                className="btn-lift inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white text-sm font-semibold shadow-emerald"
              >
                <Calendar className="w-4 h-4 text-turmeric-400 shrink-0" />
                <span>{t.nav.book}</span>
              </Link>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <Link
                href="/book"
                className="min-h-[40px] inline-flex items-center px-3.5 py-2 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white text-xs font-semibold sm:hidden"
              >
                Book
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-ink-heading hover:bg-ivory-200 border border-ivory-300"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-ivory-300 px-4 pt-3 pb-6 space-y-2 shadow-card">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200 mb-2">
              <span className="text-sm font-semibold text-ink-heading">
                Language / భాష
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1.5 text-sm rounded-full font-semibold transition-colors ${
                    language === "en"
                      ? "bg-forest-900 text-white"
                      : "bg-ivory-100 text-ink-body border border-ivory-300"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("te")}
                  lang="te"
                  className={`px-3 py-1.5 text-sm rounded-full font-semibold transition-colors ${
                    language === "te"
                      ? "bg-forest-900 text-white"
                      : "bg-ivory-100 text-ink-body border border-ivory-300"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            <div className="space-y-1">
              {allMobileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-forest-900 text-white font-semibold"
                      : "text-ink-heading hover:bg-ivory-100"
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
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm shadow-emerald"
              >
                <Calendar className="w-4 h-4 text-turmeric-400" />
                <span>{t.nav.book}</span>
              </Link>
              <a
                href="tel:+917075649399"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-forest-900 text-forest-900 font-semibold text-sm hover:bg-ivory-100"
              >
                <Phone className="w-4 h-4 text-forest-900" />
                <span>Call Clinic: +91 70756 49399</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
