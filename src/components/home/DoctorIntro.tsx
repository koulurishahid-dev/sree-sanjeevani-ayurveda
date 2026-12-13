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
              Physician Profile
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Dedicated Ayurvedic Care by Dr. Jamal Khan
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Doctor Portrait Card (4:5 portrait) */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-card overflow-hidden bg-white border border-ivory-300 shadow-card">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-forest-950">
                <Image
                  src="/images/doctor-clinic.svg"
                  alt="Dr. Jamal Khan consulting room at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore"
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 440px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-heading font-semibold text-white">
                    Dr. Jamal Khan
                  </h3>
                  <p className="text-sm text-turmeric-300 font-medium">
                    B.A.M.S. (Bachelor of Ayurvedic Medicine &amp; Surgery)
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-3 text-sm text-ink-body">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-ink-heading">Registration:</strong> Reg. No. [AP-AYU-XXXX] · Board of Indian Medicine, Andhra Pradesh
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-ink-heading">Focus:</strong> Kerala Panchakarma, <em className="italic">Nadi Pariksha</em> (pulse examination), Joint &amp; Spine Care
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-turmeric-600 shrink-0 mt-1" />
                  <span>Trunk Road, Opp. Children&apos;s Park, Nellore, AP</span>
                </div>

                <Link
                  href="/doctor"
                  className="btn-lift mt-2 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm"
                >
                  <span>View Full Doctor Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Clinical Pillars */}
          <Reveal delayMs={100} className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-ink-heading">
                Root-Cause Assessment &amp; Classical Care
              </h3>
              <p className="text-base text-ink-body mt-2 leading-relaxed">
                Dr. Jamal Khan evaluates root <em className="italic">Nidana</em> (causative factors) using <em className="italic">Nadi Pariksha</em> (pulse examination) paired with personalized <em className="italic">Pathya Ahara-Vihara</em> (diet and lifestyle) guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
                <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                  <span>Pulse Examination</span>
                </div>
                <p className="text-sm text-ink-body line-clamp-2">
                  Careful assessment of Vata, Pitta, and Kapha balance before any therapy.
                </p>
              </div>

              <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
                <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                  <span>Kerala Panchakarma</span>
                </div>
                <p className="text-sm text-ink-body line-clamp-2">
                  Shirodhara, Kizhi, and Kati Vasti performed following classical Kerala methods.
                </p>
              </div>

              <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
                <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                  <span>Licensed Formulations</span>
                </div>
                <p className="text-sm text-ink-body line-clamp-2">
                  Herbal decoctions and medicated oils sourced from licensed Ayurvedic manufacturers.
                </p>
              </div>

              <div className="p-5 rounded-card bg-white border border-ivory-300 shadow-xs space-y-1.5">
                <div className="font-semibold text-base text-ink-heading flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-turmeric-600 shrink-0" />
                  <span>Clinical Hygiene</span>
                </div>
                <p className="text-sm text-ink-body line-clamp-2">
                  Therapy tables (<em className="italic">Droni</em>), linens, and vessels sanitized after every session.
                </p>
              </div>
            </div>

            <p className="p-4 rounded-card bg-white border border-ivory-300 text-sm text-ink-body">
              <strong className="text-ink-heading">Our Commitment:</strong> honest diagnosis, no guaranteed-cure claims. All clinical guidance follows NCISM standards.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
