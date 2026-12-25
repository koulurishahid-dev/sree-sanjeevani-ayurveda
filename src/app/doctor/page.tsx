import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  HeartPulse,
  ShieldCheck,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Stethoscope,
  Phone,
  MessageCircle,
} from "lucide-react";

export const metadata = {
  title: "Dr. Khaja Mastan, B.A.M.S. | Sree Sanjeevani Ayurvedha Vaidyalayam | Nellore",
  description:
    "Dr. Khaja Mastan, B.A.M.S. is the authorized Ayurvedic physician at Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore. Jamal Khan's treatments are also available in this hospital.",
};

export default function DoctorProfilePage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-12 sm:py-16 border-b border-forest-800 relative overflow-hidden">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-sm font-semibold text-turmeric-300 bg-forest-950/80 px-4 py-1.5 rounded-full border border-turmeric-400/40 inline-block">
              Authorized Physician · Nellore
            </span>
            <h1 className="font-heading font-semibold text-white">
              Dr. Khaja Mastan, B.A.M.S.
            </h1>
            <p className="text-base sm:text-lg text-ivory-200/90">
              Authorized physician at Sree Sanjeevani Ayurvedha Vaidyalayam, delivering classical Ayurvedic &amp; Kerala Panchakarma care. Jamal Khan&apos;s treatments are also available in this hospital.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Authorized Physician */}
            <div className="bg-white text-ink-heading rounded-card overflow-hidden border-2 border-turmeric-400 shadow-card flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-56 aspect-[4/5] shrink-0 bg-ivory-100">
                <Image
                  src="/images/dr-khaja-mastan.png"
                  alt="Dr. Khaja Mastan, B.A.M.S., Authorized Clinic Physician"
                  fill
                  sizes="(max-width: 640px) 92vw, 224px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-xs font-semibold text-ink-heading bg-turmeric-50 px-2.5 py-0.5 rounded-full border border-turmeric-300">
                    Authorized Clinic Physician
                  </span>
                  <h2 className="text-2xl font-heading font-semibold text-ink-heading mt-2">
                    Dr. Khaja Mastan
                  </h2>
                  <p className="text-sm font-semibold text-turmeric-700 mt-0.5">
                    B.A.M.S. (Bachelor of Ayurvedic Medicine &amp; Surgery)
                  </p>
                </div>
                <div className="text-sm text-ink-body space-y-1.5 pt-2 border-t border-ivory-200">
                  <p>• Reg. No. [AP-AYU-XXXX] · Board of Indian Medicine, AP</p>
                  <p>• Authorized Physician in Nellore Clinic</p>
                  <p>• Jamal Khan&apos;s treatments are also available in this hospital</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="btn-lift inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-turmeric-500 hover:bg-terracotta-500 text-forest-950 hover:text-white font-semibold text-sm shadow-turmeric"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>
            <a
              href="tel:+917075649399"
              className="btn-lift inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-ink-heading font-semibold text-sm shadow-md"
            >
              <Phone className="w-4 h-4 text-forest-900" />
              <span>Call: +91 70756 49399</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 border-b border-emerald-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Clinical Background */}
          <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-emerald-100 shadow-card space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-950 flex items-center gap-3">
              <Stethoscope className="w-7 h-7 text-emerald-600" />
              <span>Clinical Lineage & Specialization</span>
            </h2>
            <p className="text-sm sm:text-base text-forest-900 leading-relaxed font-normal">
              Dr. Khaja Mastan is an Ayurvedic physician committed to practicing classical Ayurveda with scientific discipline and therapeutic rigor. Having completed formal institutional B.A.M.S. education and clinical training in the traditions of Kerala Panchakarma, the clinic guides patients through systemic bio-cleansing, chronic pain rehabilitation, and constitutional health restoration.
            </p>
            <p className="text-sm sm:text-base text-forest-900 leading-relaxed font-normal">
              At Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore, we maintain that true Ayurvedic healing demands time, precision, and adherence to foundational principles (Jamal Khan&apos;s treatments are also available in this hospital):
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100">
                <div className="font-bold text-sm text-forest-950 mb-1">
                  1. Comprehensive Nadi Pariksha
                </div>
                <p className="text-xs text-forest-800 leading-relaxed">
                  Evaluating the subtle radial pulse rhythms corresponding to Vata, Pitta, and Kapha to detect doshic disturbances before gross structural damage occurs.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100">
                <div className="font-bold text-sm text-forest-950 mb-1">
                  2. Authentic Kerala Formulations
                </div>
                <p className="text-xs text-forest-800 leading-relaxed">
                  Utilizing traditional decoctions, fermented arishtams, and cold-pressed medicated oils processed strictly according to ancient pharmacopeia.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100">
                <div className="font-bold text-sm text-forest-950 mb-1">
                  3. Musculoskeletal & Spine Focus
                </div>
                <p className="text-xs text-forest-800 leading-relaxed">
                  Specialized non-surgical protocols for lumbar and cervical spondylosis, osteoarthritis, frozen shoulder, and sciatica using Kati Vasti and Kizhi therapies.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100">
                <div className="font-bold text-sm text-forest-950 mb-1">
                  4. Dietetic Medicine (Pathya Ahara)
                </div>
                <p className="text-xs text-forest-800 leading-relaxed">
                  No medicine is complete without right food. Clear, written guidelines specifying seasonal and digestive dietary rules for each patient.
                </p>
              </div>
            </div>
          </div>

          {/* Ethical Commitment Notice */}
          <div className="bg-forest-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-bold font-heading text-forest-950 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <span>Ethical Statement & Medical Integrity</span>
            </h3>
            <p className="text-xs sm:text-sm text-forest-900 leading-relaxed">
              Dr. Khaja Mastan and the management of Sree Sanjeevani Ayurvedha Vaidyalayam strictly uphold the statutory and ethical regulations of the National Commission for Indian System of Medicine (NCISM) and Andhra Pradesh Ayurvedic Medical practice guidelines. We do not promote exaggerated claims, panaceas, or instantaneous cures. Every consultation is conducted with clinical humility and transparency.
            </p>
          </div>

          {/* Consultation Schedule Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-100 shadow-card flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold font-heading text-forest-950">
                Consultation Timings in Nellore
              </h3>
              <p className="text-xs sm:text-sm text-forest-800 mt-1">
                OPD: Mon – Sat 9:00 AM – 10:00 PM | Sun 9:00 AM – 10:30 PM (Open 24 Hours on Google Maps · Call ahead to confirm)
              </p>
              <p className="text-xs text-emerald-800 font-bold mt-1">
                15/02/12, James Garden, Beside Navata Transport, Near Atmakur Bus Stand, Nellore Bazar, AP 524001
              </p>
            </div>
            <Link
              href="/book"
              className="shrink-0 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald transition-all"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
