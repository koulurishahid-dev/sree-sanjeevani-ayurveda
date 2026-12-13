"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinicFAQs } from "@/data/clinicData";
import Reveal from "@/components/ui/Reveal";

export default function FAQSection() {
  const { language } = useLanguage();
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-12 sm:py-24 bg-ivory-200 border-b border-ivory-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block mb-3">
              Patient Guidance
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-ink-body mt-2">
              Preparation steps, consultation procedures, and visiting details for our Nellore clinic.
            </p>
          </div>
        </Reveal>

        {/* Accessible Accordion with Smooth Height Transition & Plus/Minus Icon */}
        <div className="space-y-3">
          {clinicFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = language === "te" ? faq.question_te : faq.question_en;
            const answer = language === "te" ? faq.answer_te : faq.answer_en;

            return (
              <div
                key={faq.id}
                lang={language === "te" ? "te" : "en"}
                className="bg-white rounded-card border border-ivory-300 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-semibold text-lg text-ink-heading hover:text-forest-900 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                >
                  <span>{question}</span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-forest-900 text-white rotate-180"
                        : "bg-ivory-100 text-forest-900 border border-ivory-300"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-ink-body leading-relaxed border-t border-ivory-200">
                      <p>{answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/book"
            className="btn-lift min-h-[48px] inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm shadow-emerald"
          >
            <Calendar className="w-4 h-4 text-turmeric-400" />
            <span>Schedule Your Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
