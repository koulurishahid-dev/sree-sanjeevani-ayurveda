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

const doctors = [
  {
    name: "Dr. Khaja Mastan",
    credentials: "B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery)",
    role: "Authorized Clinic Physician",
    image: "/images/dr-khaja-mastan.png",
    alt: "Dr. Khaja Mastan, B.A.M.S., Authorized Clinic Physician at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore",
    highlight: "Authorized Practitioner · Reg. No. [AP-AYU-XXXX], Board of Indian Medicine, AP",
    focus: "Consultations & Panchakarma care practicing Dr. Mohammed Jamal Khan's classical treatment protocols",
  },
  {
    name: "Dr. Mohammed Jamal Khan",
    credentials: "D.A.G.P, P.C.H.P, D.A.U.M",
    role: "Treatment Protocol & Clinical Lineage",
    image: "/images/dr-jamal-khan.png",
    alt: "Dr. Mohammed Jamal Khan, Senior Ayurvedic Specialist whose classical treatments are practiced at Sree Sanjeevani Ayurvedha Vaidyalayam",
    highlight: "Rashtriya Vaidya Samman & Parampara Ayurveda Vaidya Ratna Awardee",
    focus: "Founder of the classical Kerala Panchakarma, Nadi Pariksha (pulse examination) & herbal protocols followed at the clinic",
  },
];

export default function DoctorIntro() {
  return (
    <section className="py-12 sm:py-20 bg-ivory-200 border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block mb-3">
              Authorized Physician &amp; Clinical Lineage
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Dr. Khaja Mastan, B.A.M.S.
            </h2>
            <p className="text-base text-ink-body mt-2">
              Authorized physician in Nellore practicing the classical Ayurvedic &amp; Kerala Panchakarma treatments of <strong className="text-ink-heading">Dr. Mohammed Jamal Khan</strong>.
            </p>
          </div>
        </Reveal>

        {/* Two Doctors Grid: Authorized Physician + Treatment Lineage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {doctors.map((doc, idx) => (
            <Reveal key={doc.name} delayMs={idx * 80}>
              <article
                className={`bg-white rounded-card overflow-hidden border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col sm:flex-row h-full ${
                  idx === 0 ? "border-turmeric-400 ring-1 ring-turmeric-300/40" : "border-ivory-300"
                }`}
              >
                {/* 4:5 Portrait */}
                <div className="relative w-full sm:w-48 md:w-52 aspect-[4/5] shrink-0 bg-ivory-100 overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={doc.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 220px"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover object-top"
                  />
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        idx === 0
                          ? "bg-turmeric-50 text-ink-heading border-turmeric-300"
                          : "bg-ivory-100 text-forest-900 border-ivory-300"
                      }`}
                    >
                      {doc.role}
                    </span>
                    <h3 className="text-2xl font-heading font-semibold text-ink-heading leading-snug">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-semibold text-turmeric-700">
                      {doc.credentials}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-ink-body pt-2 border-t border-ivory-200">
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                      <span>{doc.highlight}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                      <span>{doc.focus}</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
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
                <span>Kerala Panchakarma</span>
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
              <span>Doctor &amp; Lineage Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
