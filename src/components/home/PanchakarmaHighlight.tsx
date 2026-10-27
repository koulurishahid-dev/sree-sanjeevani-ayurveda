"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, ShieldAlert, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PanchakarmaHighlight() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-forest-950 text-white relative overflow-hidden border-b border-forest-800">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34D399_1.5px,transparent_1.5px)] [background-size:28px_28px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-forest-900 border border-emerald-500/40 px-4 py-1.5 rounded-full inline-block mb-3 shadow-inner">
            {t.panchakarmaSection.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
            {t.panchakarmaSection.title}
          </h2>
          <p className="text-base text-emerald-100/90 mt-3 leading-relaxed">
            {t.panchakarmaSection.subtitle}
          </p>
        </div>

        {/* 3 Steps: Radiant Green-accented Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {t.panchakarmaSection.steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-forest-900/90 rounded-3xl p-8 border border-emerald-500/30 shadow-2xl flex flex-col justify-between hover:border-emerald-400 transition-all group"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600/30 text-emerald-300 font-heading font-extrabold text-2xl flex items-center justify-center border-2 border-emerald-400/50 shadow-emerald group-hover:scale-105 transition-transform">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-heading text-white">
                  {step.name}
                </h3>
                <p className="text-sm text-emerald-100/80 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-forest-800 flex items-center gap-2 text-xs text-emerald-300 font-medium">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Supervised by Dr. Jamal Khan</span>
              </div>
            </div>
          ))}
        </div>

        {/* Safety & Protocol Callout (Crisp White Card on Deep Green) */}
        <div className="bg-white text-forest-950 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl border-2 border-emerald-100">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-lg font-bold font-heading text-forest-950 flex items-center justify-center sm:justify-start gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-600" />
              <span>Prior Clinical Evaluation is Mandatory</span>
            </h4>
            <p className="text-xs sm:text-sm text-forest-800 max-w-2xl leading-relaxed font-normal">
              Panchakarma is a potent medical procedure. Therapies are never performed without an initial in-person pulse examination (Nadi Pariksha) and assessment of digestive fire (Agni).
            </p>
          </div>

          <Link
            href="/services/kerala-panchakarma-chikitsa"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald transition-all hover:scale-105"
          >
            <span>Read Complete Protocol</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
