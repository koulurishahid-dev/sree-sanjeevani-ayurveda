"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, FileText, CheckCircle2, Clock, Calendar, ShieldCheck, HeartPulse } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinicFAQs } from "@/data/clinicData";

export default function FAQSection() {
  const { language, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-ivory-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-forest-50 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Patient Care & Guidance
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-forest-900">
            Patient Information & Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-forest-800 mt-2">
            Essential preparation steps, consultation procedures, and clear answers to guide your visit to our Nellore clinic.
          </p>
        </div>

        {/* 4-Step Consultation Process */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-ivory-100 border border-ivory-300 space-y-6">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold font-heading text-forest-900 flex items-center justify-center sm:justify-start gap-2">
              <HeartPulse className="w-5 h-5 text-emerald-600" />
              <span>How Your Consultation Proceeds</span>
            </h3>
            <p className="text-xs text-forest-700 mt-1">
              Every step at Sree Sanjeevani Ayurvedha Vaidyalayam is designed for thoroughness and patient comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-ivory-300 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-mint-300 font-bold text-xs flex items-center justify-center">
                01
              </div>
              <h4 className="font-bold text-xs text-forest-900">Slot Reservation</h4>
              <p className="text-[11px] text-forest-700 leading-relaxed">
                Reserve your 30-minute consultation slot online or via phone to avoid waiting queues.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-ivory-300 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-mint-300 font-bold text-xs flex items-center justify-center">
                02
              </div>
              <h4 className="font-bold text-xs text-forest-900">Nadi Pariksha</h4>
              <p className="text-[11px] text-forest-700 leading-relaxed">
                In-person pulse assessment by Dr. Jamal Khan to identify Tridosha balance and metabolic health.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-ivory-300 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-mint-300 font-bold text-xs flex items-center justify-center">
                03
              </div>
              <h4 className="font-bold text-xs text-forest-900">Classical Therapy</h4>
              <p className="text-[11px] text-forest-700 leading-relaxed">
                If clinically indicated, authentic Kerala Panchakarma therapies are planned in our hygienic rooms.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-ivory-300 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-mint-300 font-bold text-xs flex items-center justify-center">
                04
              </div>
              <h4 className="font-bold text-xs text-forest-900">Ahara-Vihara Plan</h4>
              <p className="text-[11px] text-forest-700 leading-relaxed">
                Personalized dietary and lifestyle rules to sustain long-term vitality and prevent recurrence.
              </p>
            </div>
          </div>
        </div>

        {/* Patient Preparation Guidance Tips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 text-xs">
          <div className="p-4 rounded-2xl bg-forest-50 border border-emerald-200 space-y-1">
            <div className="font-bold text-forest-900 flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Before Your Pulse Examination</span>
            </div>
            <p className="text-forest-700 leading-relaxed">
              For optimal accuracy during Nadi Pariksha, please avoid heavy meals, caffeine, or intense exertion within 2 hours of your consultation.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-forest-50 border border-emerald-200 space-y-1">
            <div className="font-bold text-forest-900 flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Medical Records Notice</span>
            </div>
            <p className="text-forest-700 leading-relaxed">
              Please carry your physical scan films, laboratory reports, and ongoing prescription slips to your face-to-face consultation.
            </p>
          </div>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-3.5">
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
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-forest-900 hover:text-emerald-700 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{question}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-forest-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-700" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-forest-800 leading-relaxed border-t border-ivory-200 bg-ivory-50/50">
                    <p>{answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Consultation Action */}
        <div className="mt-12 text-center">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald transition-all"
          >
            <Calendar className="w-4 h-4 text-mint-200" />
            <span>Schedule Your In-Person Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
