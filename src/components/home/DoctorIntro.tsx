"use client";

import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, HeartPulse, Stethoscope, ArrowRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DoctorIntro() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-white border-b border-emerald-100 relative">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#10B981_0.8px,transparent_0.8px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Doctor Portrait / Clinical Graphic in Rich Green Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden bg-forest-900 p-1 shadow-2xl border-2 border-emerald-500/30">
                <div className="bg-gradient-to-br from-forest-900 to-forest-950 rounded-[22px] p-8 text-center text-white space-y-6">
                  {/* Physician Emblem */}
                  <div className="w-28 h-28 mx-auto rounded-full bg-emerald-600/30 border-4 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-xl">
                    <HeartPulse className="w-14 h-14" />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 block mb-1">
                      Ayurvedic Physician & Panchakarma Specialist
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-white">
                      Dr. Jamal Khan
                    </h3>
                    <p className="text-sm text-emerald-200 mt-1 font-semibold">
                      B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery)
                    </p>
                  </div>

                  {/* Medical Registration & Integrity Box */}
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-left space-y-2">
                    <div className="flex items-start gap-2.5 text-xs text-emerald-100">
                      <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Registration:</strong> Registered Ayurvedic Practitioner under AP State Medical Board / Medical Council.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-emerald-100">
                      <Award className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Clinical Specialization:</strong> Classical Kerala Panchakarma Protocols & Musculoskeletal Care.
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/doctor"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-forest-950 font-extrabold text-sm shadow-xl transition-all hover:scale-102"
                  >
                    <span>{t.doctorSection.viewFullProfile}</span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Principles on Crisp White */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block">
                {t.doctorSection.badge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-forest-950 mt-3">
                {t.doctorSection.title}
              </h2>
              <p className="text-sm font-bold text-emerald-700 mt-1">
                {t.doctorSection.qualifications}
              </p>
            </div>

            <p className="text-base text-forest-900 leading-relaxed font-normal">
              {t.doctorSection.bio}
            </p>

            {/* Guiding Principles: Clean White Cards with Green Highlights */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-forest-950 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Clinical & Diagnostic Philosophy</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.doctorSection.principles.map((principle, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-forest-50/70 border border-emerald-100 shadow-xs hover:border-emerald-300 hover:bg-white transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-xs sm:text-sm text-forest-900 font-semibold leading-snug">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-forest-900 leading-relaxed flex items-start gap-3">
              <Stethoscope className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-950">Ethical Clinical Standard:</strong> Dr. Jamal Khan does not prescribe commercialized or unsubstantiated panaceas. All treatment durations and Panchakarma sessions are individually decided following clinical examination of the patient&apos;s doshic constitution and health status.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
