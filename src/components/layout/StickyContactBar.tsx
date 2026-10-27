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
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-forest-950/95 backdrop-blur-md border-t border-forest-800 p-2 sm:p-3 md:hidden shadow-2xl safe-area-bottom">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Button */}
        <a
          href={`tel:${phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-forest-900 text-white active:bg-forest-800 border border-emerald-500/30 transition-colors"
        >
          <Phone className="w-4 h-4 text-emerald-400 mb-0.5" />
          <span className="text-[11px] font-bold">{t.hero.callNow}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-600 text-white active:bg-emerald-700 shadow-emerald transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-white mb-0.5" />
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>

        {/* Book Appointment CTA */}
        <Link
          href="/book"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white text-forest-950 font-extrabold active:bg-emerald-50 shadow-md transition-colors"
        >
          <Calendar className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span className="text-[11px] font-extrabold">Book Slot</span>
        </Link>
      </div>
    </div>
  );
}
