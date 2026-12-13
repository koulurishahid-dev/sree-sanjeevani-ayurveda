"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BotanicalMotif from "@/components/ui/BotanicalMotif";
import Reveal from "@/components/ui/Reveal";

export default function PanchakarmaHighlight() {
  const { language, t } = useLanguage();

  return (
    <section className="py-12 sm:py-20 bg-forest-900 text-white relative overflow-hidden border-b border-forest-950">
      <BotanicalMotif
        variant="mandala"
        className="hidden md:block absolute -bottom-24 -right-24 w-80 h-80 text-turmeric-400/5 pointer-events-none"
      />

      <div
        lang={language === "te" ? "te" : "en"}
        className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-turmeric-300 bg-forest-950/70 border border-turmeric-400/30 px-4 py-1 rounded-full inline-block mb-3">
              {t.panchakarmaSection.badge}
            </span>
            <h2 className="font-heading font-semibold text-white">
              {t.panchakarmaSection.title}
            </h2>
            <p className="text-base text-ivory-200/90 mt-2 leading-relaxed">
              {t.panchakarmaSection.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Vertical timeline on mobile, Horizontal stepper on desktop */}
        <div className="relative mb-12">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-0.5 bg-turmeric-400/30"
          />

          <div className="relative space-y-6 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
            {/* Mobile vertical connector line */}
            <div
              aria-hidden="true"
              className="md:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-turmeric-400/30"
            />

            {t.panchakarmaSection.steps.map((step, idx) => (
              <Reveal key={idx} delayMs={idx * 80}>
                <div className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-4 md:text-center">
                  {/* Numbered Turmeric Gold Circle */}
                  <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-turmeric-500 text-forest-950 font-heading font-semibold text-xl flex items-center justify-center shadow-turmeric shrink-0 border-2 border-turmeric-300">
                    0{idx + 1}
                  </div>

                  <div className="bg-forest-950/75 border border-turmeric-400/20 rounded-card p-5 sm:p-6 flex-1 w-full">
                    <h3 className="text-xl font-heading font-semibold text-white">
                      {step.name}
                    </h3>
                    <p className="text-sm sm:text-base text-ivory-200/90 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Clinical Evaluation Callout */}
        <Reveal>
          <div className="bg-white text-ink-heading rounded-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-card">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-xl font-heading font-semibold text-ink-heading flex items-center justify-center sm:justify-start gap-2">
                <HeartHandshake className="w-5 h-5 text-forest-900" />
                <span>Prior Clinical Evaluation</span>
              </h3>
              <p className="text-sm sm:text-base text-ink-body max-w-2xl leading-relaxed">
                Therapies are planned only after an in-person <em className="italic">Nadi Pariksha</em> (pulse examination) and assessment of <em className="italic">Agni</em> (digestive fire).
              </p>
            </div>

            <Link
              href="/services/kerala-panchakarma-chikitsa"
              className="btn-lift shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm shadow-emerald"
            >
              <span>Read Protocol</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
