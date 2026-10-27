"use client";

import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, HeartPulse, Stethoscope, ArrowRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DoctorIntro() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Doctor Portrait / Clinical Graphic */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden bg-forest-800 p-1 shadow-xl border border-forest-600/40">
                <div className="bg-gradient-to-br from-forest-900 to-forest-800 rounded-[22px] p-8 text-center text-ivory-50 space-y-6">
                  {/* Physician Emblem */}
                  <div className="w-28 h-28 mx-auto rounded-full bg-forest-700 border-4 border-gold-400 flex items-center justify-center text-gold-300 shadow-xl">
                    <HeartPulse className="w-14 h-14" />
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-400 block mb-1">
                      Ayurvedic Physician & Panchakarma Specialist
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-ivory-50">
                      Dr. Jamal Khan
                    </h3>
                    <p className="text-sm text-sage-200 mt-1 font-medium">
                      B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery)
                    </p>
                  </div>

                  {/* Medical Registration & Integrity Box */}
                  <div className="bg-forest-950/60 p-4 rounded-2xl border border-forest-700/80 text-left space-y-2">
                    <div className="flex items-start gap-2 text-xs text-sage-300">
                      <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Registration:</strong> Registered Ayurvedic Practitioner under AP State Medical Board / Medical Council.
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-sage-300">
                      <Award className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Clinical Specialization:</strong> Classical Kerala Panchakarma Protocols & Musculoskeletal Care.
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/doctor"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-colors"
                  >
                    <span>{t.doctorSection.viewFullProfile}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Principles */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full">
                {t.doctorSection.badge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-forest-900 mt-3">
                {t.doctorSection.title}
              </h2>
              <p className="text-sm font-semibold text-sage-800 mt-1">
                {t.doctorSection.qualifications}
              </p>
            </div>

            <p className="text-base text-forest-800 leading-relaxed">
              {t.doctorSection.bio}
            </p>

            {/* Guiding Principles */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-forest-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gold-600" />
                <span>Clinical & Diagnostic Philosophy</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.doctorSection.principles.map((principle, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-ivory-300 shadow-sm"
                  >
                    <div className="w-5 h-5 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-xs sm:text-sm text-forest-900 font-medium leading-snug">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sage-50 border border-sage-200 text-xs text-sage-900 leading-relaxed flex items-start gap-3">
              <Stethoscope className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
              <div>
                <strong>Ethical Clinical Standard:</strong> Dr. Jamal Khan does not prescribe commercialized or unsubstantiated panaceas. All treatment durations and Panchakarma sessions are individually decided following clinical examination of the patient&apos;s doshic constitution and health status.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
