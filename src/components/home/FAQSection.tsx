"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinicFAQs } from "@/data/clinicData";

export default function FAQSection() {
  const { language, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-forest-50/40 border-b border-emerald-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
            {t.faq.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-forest-950">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-forest-800 mt-2">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion List: Crisp White Cards with Emerald Details */}
        <div className="space-y-4">
          {clinicFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = language === "te" ? faq.question_te : faq.question_en;
            const answer = language === "te" ? faq.answer_te : faq.answer_en;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-3xl border border-emerald-100 shadow-card overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-forest-950 hover:text-emerald-700 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3.5">
                    <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-800" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-forest-900 leading-relaxed border-t border-emerald-50 bg-forest-50/30">
                    <p>{answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
