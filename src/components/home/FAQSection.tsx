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
    <section className="py-20 bg-ivory-50 border-b border-ivory-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full inline-block mb-3">
            {t.faq.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-forest-900">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-forest-700 mt-2">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {clinicFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = language === "te" ? faq.question_te : faq.question_en;
            const answer = language === "te" ? faq.answer_te : faq.answer_en;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-ivory-300 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-semibold text-base sm:text-lg text-forest-900 hover:text-forest-600 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-gold-500 shrink-0" />
                    <span>{question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-forest-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-forest-700" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-forest-800 leading-relaxed border-t border-ivory-200 bg-ivory-50/50">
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
