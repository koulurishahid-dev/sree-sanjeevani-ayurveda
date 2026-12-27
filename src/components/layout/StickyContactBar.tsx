"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function StickyContactBar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  const phone = "+91 70756 49399";
  const rawWhatsApp = "917075649399";
  const whatsappUrl = buildWhatsAppLink(
    rawWhatsApp,
    "Namaste Dr. Khaja Mastan, I would like to enquire about an Ayurvedic consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  useEffect(() => {
    const isInputFocused = () => {
      const tag = document.activeElement?.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    };

    const handleFocusChange = () => {
      setHidden(isInputFocused());
    };

    window.addEventListener("focusin", handleFocusChange);
    window.addEventListener("focusout", handleFocusChange);

    // Hide when #appointment-form is in view
    const formEl = document.getElementById("appointment-form");
    let observer: IntersectionObserver | null = null;
    if (formEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setHidden(entry.isIntersecting || isInputFocused());
        },
        { threshold: 0.1 }
      );
      observer.observe(formEl);
    }

    return () => {
      window.removeEventListener("focusin", handleFocusChange);
      window.removeEventListener("focusout", handleFocusChange);
      observer?.disconnect();
    };
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  if (hidden) return null;

  return (
    <div className="sticky-bar fixed bottom-0 left-0 right-0 z-40 bg-forest-950/95 backdrop-blur-md border-t border-forest-900 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${phone}`}
          className="min-h-[48px] flex items-center justify-center gap-1.5 px-2 rounded-full bg-forest-900 text-white active:bg-forest-800 border border-turmeric-500/30 transition-colors text-sm font-semibold"
        >
          <Phone className="w-4 h-4 text-turmeric-400 shrink-0" />
          <span>{t.hero.callNow}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] flex items-center justify-center gap-1.5 px-2 rounded-full bg-turmeric-500 text-forest-950 active:bg-turmeric-400 shadow-turmeric transition-colors text-sm font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-forest-950 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/book"
          className="min-h-[48px] flex items-center justify-center gap-1.5 px-2 rounded-full bg-white text-ink-heading hover:bg-terracotta-50 active:bg-ivory-200 shadow-md transition-colors text-sm font-semibold"
        >
          <Calendar className="w-4 h-4 text-forest-900 shrink-0" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
