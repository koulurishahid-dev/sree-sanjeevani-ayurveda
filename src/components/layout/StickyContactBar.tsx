"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function StickyContactBar() {
  const { t } = useLanguage();
  const phone = "+91 94402 85678";
  const rawWhatsApp = "919440285678";
  const whatsappUrl = buildWhatsAppLink(
    rawWhatsApp,
    "Namaste Dr. Jamal Khan, I would like to enquire about an Ayurvedic consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore."
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-forest-900/95 backdrop-blur-md border-t border-forest-700 p-2 sm:p-3 md:hidden shadow-2xl safe-area-bottom">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Button */}
        <a
          href={`tel:${phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-forest-800 text-ivory-50 active:bg-forest-700 border border-forest-600 transition-colors"
        >
          <Phone className="w-4 h-4 text-gold-400 mb-0.5" />
          <span className="text-[11px] font-semibold">{t.hero.callNow}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-700 text-white active:bg-emerald-800 shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-200 mb-0.5" />
          <span className="text-[11px] font-semibold">WhatsApp</span>
        </a>

        {/* Book Appointment CTA */}
        <Link
          href="/book"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gold-500 text-forest-950 font-bold active:bg-gold-600 shadow-md transition-colors"
        >
          <Calendar className="w-4 h-4 text-forest-900 mb-0.5" />
          <span className="text-[11px] font-bold">Book Slot</span>
        </Link>
      </div>
    </div>
  );
}
