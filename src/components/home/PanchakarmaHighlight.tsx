"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, ShieldAlert, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PanchakarmaHighlight() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-forest-900 text-ivory-50 relative overflow-hidden border-b border-forest-800">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D9B976_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 border border-forest-700 px-3.5 py-1.5 rounded-full inline-block mb-3">
            {t.panchakarmaSection.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ivory-50">
            {t.panchakarmaSection.title}
          </h2>
          <p className="text-base text-ivory-200 mt-3 leading-relaxed">
            {t.panchakarmaSection.subtitle}
          </p>
        </div>

        {/* 3 Steps Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {t.panchakarmaSection.steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-forest-800/80 rounded-3xl p-8 border border-forest-700 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-forest-700 text-gold-400 font-heading font-extrabold text-xl flex items-center justify-center border border-forest-600">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-heading text-gold-300">
                  {step.name}
                </h3>
                <p className="text-sm text-ivory-200 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-forest-700/60 flex items-center gap-2 text-xs text-sage-300">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                <span>Supervised by Dr. Jamal Khan</span>
              </div>
            </div>
          ))}
        </div>

        {/* Safety & Protocol Callout */}
        <div className="bg-forest-950/80 border border-gold-400/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-lg font-bold font-heading text-ivory-50 flex items-center justify-center sm:justify-start gap-2">
              <HeartHandshake className="w-5 h-5 text-gold-400" />
              <span>Prior Clinical Evaluation is Mandatory</span>
            </h4>
            <p className="text-xs sm:text-sm text-ivory-200 max-w-2xl leading-relaxed">
              Panchakarma is a potent medical procedure. Therapies are never performed without an initial in-person pulse examination (Nadi Pariksha) and assessment of digestive fire (Agni).
            </p>
          </div>

          <Link
            href="/services/kerala-panchakarma-chikitsa"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-colors"
          >
            <span>Read Complete Protocol</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
