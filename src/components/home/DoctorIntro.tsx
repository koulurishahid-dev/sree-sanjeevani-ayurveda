"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { BLUR_DATA_URL } from "@/lib/imagePlaceholder";
import Reveal from "@/components/ui/Reveal";

export default function DoctorIntro() {
  return (
    <section className="py-12 sm:py-20 bg-ivory-200 border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block mb-3">
              Chief Ayurvedic Physician
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Dr. Khaja Mastan, B.A.M.S.
            </h2>
            <p className="text-base text-ink-body mt-2">
              Authorized physician in Nellore providing classical Ayurvedic &amp; Keraliya Panchakarma care. <span className="text-ink-heading font-medium">Jamal Khan&apos;s treatments are also available in this hospital.</span>
            </p>
          </div>
        </Reveal>

        {/* Single Physician Card */}
        <div className="max-w-3xl mx-auto mb-10">
          <Reveal>
            <article className="bg-white rounded-card overflow-hidden border border-turmeric-400 ring-1 ring-turmeric-300/40 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col sm:flex-row">
              {/* 4:5 Portrait */}
              <div className="relative w-full sm:w-56 md:w-64 aspect-[4/5] shrink-0 bg-ivory-100 overflow-hidden">
                <Image
                  src="/images/dr-khaja-mastan.png"
                  alt="Dr. Khaja Mastan, B.A.M.S., Chief Ayurvedic Physician at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore"
                  fill
                  sizes="(max-width: 640px) 92vw, 256px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover object-top"
                />
              </div>

              {/* Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-turmeric-50 text-ink-heading border-turmeric-300">
                    Authorized Clinic Physician
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-ink-heading leading-snug">
                    Dr. Khaja Mastan
                  </h3>
                  <p className="text-sm font-semibold text-turmeric-700">
                    B.A.M.S. (Bachelor of Ayurvedic Medicine &amp; Surgery)
                  </p>
                </div>

                <div className="space-y-2.5 text-sm text-ink-body pt-3 border-t border-ivory-200">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                    <span>Authorized Practitioner · Reg. No. [AP-AYU-XXXX], Board of Indian Medicine, AP</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                    <span>Consultations, Nadi Pariksha &amp; Keraliya Panchakarma care. Jamal Khan&apos;s treatments are also available in this hospital.</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Clinical Pillars + Profile CTA */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
              <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                <span>Pulse Examination</span>
              </div>
              <p className="text-sm text-ink-body line-clamp-2">
                Assessment of Vata, Pitta, and Kapha balance before any therapy.
              </p>
            </div>

            <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
              <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                <span>Keraliya Panchakarma</span>
              </div>
              <p className="text-sm text-ink-body line-clamp-2">
                Shirodhara, Kizhi, and Kati Vasti performed following classical methods.
              </p>
            </div>

            <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
              <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                <span>Licensed Formulations</span>
              </div>
              <p className="text-sm text-ink-body line-clamp-2">
                Herbal medicines sourced from licensed Ayurvedic manufacturers.
              </p>
            </div>

            <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
              <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                <MapPin className="w-4 h-4 text-turmeric-600 shrink-0" />
                <span>Pushyami Swarnamrita</span>
              </div>
              <p className="text-sm text-ink-body line-clamp-2">
                Monthly Pushyami Nakshatra Swarnamrita Prashana drops at our clinic.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-card bg-white border border-ivory-300">
            <p className="text-sm text-ink-body text-center sm:text-left">
              <strong className="text-ink-heading">Our Commitment:</strong> honest diagnosis, no guaranteed-cure claims. All clinical guidance follows NCISM standards.
            </p>
            <Link
              href="/doctor"
              className="btn-lift shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm"
            >
              <span>View Doctor Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
