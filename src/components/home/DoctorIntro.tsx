"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  HeartPulse,
  Stethoscope,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DoctorIntro() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Clinical Trust & Ethics */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-forest-50 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Physician Profile & Clinical Trust
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-forest-900">
            Dedicated Ayurvedic Care by Dr. Jamal Khan
          </h2>
          <p className="text-sm sm:text-base text-forest-800 mt-2">
            Providing authentic Kerala Panchakarma therapies and classical pulse examination in Nellore with genuine medical integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Doctor Portrait & Facility Representation Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-forest-900 text-white shadow-xl border-2 border-emerald-600/30">
              {/* Authentic Clinic Treatment Facility Photo */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=80"
                  alt="Authentic Kerala Panchakarma consultation and treatment facility in Nellore"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-forest-900/90 text-mint-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-400/30">
                  Ayurvedic Clinical Practice
                </div>
              </div>

              {/* Physician Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-bold text-xl border border-emerald-500 shadow-sm shrink-0">
                    <HeartPulse className="w-6 h-6 text-mint-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading text-white">
                      Dr. Jamal Khan
                    </h3>
                    <p className="text-xs text-mint-300 font-semibold">
                      B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery)
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-emerald-100 bg-forest-950 p-4 rounded-2xl border border-forest-800">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-mint-300 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Medical Registration:</strong> Registered Ayurvedic Medical Practitioner under the Andhra Pradesh Medical Board.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-mint-300 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Clinical Discipline:</strong> Classical Kerala Panchakarma, Nadi Pariksha, and Musculoskeletal Supportive Care.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-mint-300 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Clinic Location:</strong> Trunk Road, Opposite Children&apos;s Park, Nellore, AP.
                    </span>
                  </div>
                </div>

                <Link
                  href="/doctor"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-emerald transition-all"
                >
                  <span>View Full Doctor Biography</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Genuine Clinical Pillars & Care Ethos */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-forest-50 px-3 py-1 rounded-full border border-emerald-200">
                Ethical Healthcare Commitment
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-900 mt-2">
                Honest Diagnosis & Classical Treatment Philosophy
              </h3>
            </div>

            <p className="text-sm sm:text-base text-forest-800 leading-relaxed font-normal">
              At Sree Sanjeevani Ayurvedha Vaidyalayam, Dr. Jamal Khan conducts detailed clinical evaluations focusing on root doshic imbalance (*Nidana*) rather than superficial symptom suppression. Consultations integrate *Nadi Pariksha* (Pulse Examination) with constitutional dietary and lifestyle counseling (*Pathya Ahara-Vihara*).
            </p>

            {/* Genuine Clinical Evidence Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-200 space-y-1">
                <div className="font-bold text-xs sm:text-sm text-forest-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Classical Pulse Examination</span>
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Careful examination of radial pulse indicators to assess constitutional Vata, Pitta, and Kapha variations.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-200 space-y-1">
                <div className="font-bold text-xs sm:text-sm text-forest-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Authentic Kerala Panchakarma</span>
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Therapies such as Shirodhara, Kizhi, and Kati Vasti administered following authentic Kerala methods.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-200 space-y-1">
                <div className="font-bold text-xs sm:text-sm text-forest-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Certified GMP Pharmacopeia</span>
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Herbal decoctions and medicated oils sourced from accredited, GMP-compliant Ayurvedic pharmacies.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-200 space-y-1">
                <div className="font-bold text-xs sm:text-sm text-forest-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Patient Safety & Hygiene</span>
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Therapy tables (*Droni*), linens, and brass vessels sanitized thoroughly after every patient session.
                </p>
              </div>
            </div>

            {/* Ethical Clinical Standard Box */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-forest-900 flex items-start gap-3">
              <Stethoscope className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-forest-950">Statutory Ethical Guarantee:</strong> We do not invent medical claims, success statistics, or guarantee miraculous cures. All clinical recommendations are made in accordance with the National Commission for Indian System of Medicine (NCISM) standards.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
