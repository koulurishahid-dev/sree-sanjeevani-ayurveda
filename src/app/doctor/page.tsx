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
  title: "Dr. Jamal Khan, B.A.M.S. | Ayurvedic Physician & Panchakarma Specialist Nellore",
  description:
    "Meet Dr. Jamal Khan, Chief Ayurvedic Physician at Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore. Specialist in Kerala Panchakarma Chikitsa and classical pulse examination.",
};

export default function DoctorProfilePage() {
  return (
    <div className="bg-ivory-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Visual Icon / Portrait Representation */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-forest-800 border-4 border-gold-400 p-2 shadow-2xl flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-forest-700 flex flex-col items-center justify-center text-center p-4">
                    <HeartPulse className="w-16 h-16 text-gold-400 mb-2" />
                    <span className="text-xs uppercase font-bold text-sage-300 tracking-wider">
                      Chief Physician
                    </span>
                    <span className="text-xl font-bold font-heading text-ivory-50 mt-1">
                      Dr. Jamal Khan
                    </span>
                    <span className="text-[11px] text-gold-300 font-semibold">
                      B.A.M.S.
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-gold-500 text-forest-950 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  Nellore, AP
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3 py-1 rounded-full border border-forest-700 inline-block">
                Ayurvedic Physician Profile
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50">
                Dr. Jamal Khan
              </h1>
              <p className="text-base sm:text-lg text-sage-200 font-medium">
                B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery) • Specialist in Kerala Panchakarma Chikitsa
              </p>

              {/* Registration notice */}
              <div className="inline-flex items-center gap-2 p-3 rounded-2xl bg-forest-950/80 border border-forest-700 text-xs text-sage-300 text-left">
                <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                <span>
                  <strong>Professional Registration:</strong> Registered Ayurvedic Medical Practitioner under the Andhra Pradesh Board / Medical Council.
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-colors"
                >
                  <Calendar className="w-4 h-4 text-forest-950" />
                  <span>Book Consultation with Dr. Khan</span>
                </Link>
                <a
                  href="tel:+919440285678"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-forest-800 hover:bg-forest-700 text-ivory-100 font-semibold text-sm border border-forest-600 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Call: +91 94402 85678</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 border-b border-ivory-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Clinical Background */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-ivory-300 shadow-sm space-y-5">
            <h2 className="text-2xl font-bold font-heading text-forest-900 flex items-center gap-3">
              <Stethoscope className="w-6 h-6 text-forest-600" />
              <span>Clinical Lineage & Specialization</span>
            </h2>
            <p className="text-sm sm:text-base text-forest-800 leading-relaxed">
              Dr. Jamal Khan is an Ayurvedic doctor committed to practicing classical Ayurveda with scientific discipline and therapeutic rigor. Having completed his formal institutional B.A.M.S. education and clinical mentorship in the renowned traditions of Kerala Panchakarma, he has guided thousands of patients through systemic bio-cleansing, chronic pain rehabilitation, and constitutional health restoration.
            </p>
            <p className="text-sm sm:text-base text-forest-800 leading-relaxed">
              At Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore, Dr. Khan maintains that true Ayurvedic healing demands time, precision, and adherence to foundational principles:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                <div className="font-bold text-sm text-forest-900 mb-1">
                  1. Comprehensive Nadi Pariksha
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Evaluating the subtle radial pulse rhythms corresponding to Vata, Pitta, and Kapha to detect doshic disturbances before gross structural damage occurs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                <div className="font-bold text-sm text-forest-900 mb-1">
                  2. Authentic Kerala Formulations
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Utilizing traditional decoctions, fermented arishtams, and cold-pressed medicated oils processed strictly according to ancient pharmacopeia.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                <div className="font-bold text-sm text-forest-900 mb-1">
                  3. Musculoskeletal & Spine Focus
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  Specialized non-surgical protocols for lumbar and cervical spondylosis, osteoarthritis, frozen shoulder, and sciatica using Kati Vasti and Kizhi therapies.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                <div className="font-bold text-sm text-forest-900 mb-1">
                  4. Dietetic Medicine (Pathya Ahara)
                </div>
                <p className="text-xs text-forest-700 leading-relaxed">
                  No medicine is complete without right food. Clear, written guidelines specifying seasonal and digestive dietary rules for each patient.
                </p>
              </div>
            </div>
          </div>

          {/* Ethical Commitment Notice */}
          <div className="bg-sage-50 border border-sage-300 rounded-3xl p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-bold font-heading text-forest-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-forest-700" />
              <span>Ethical Statement & Medical Integrity</span>
            </h3>
            <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
              Dr. Jamal Khan and the management of Sree Sanjeevani Ayurvedha Vaidyalayam strictly uphold the statutory and ethical regulations of the National Commission for Indian System of Medicine (NCISM) and Andhra Pradesh Ayurvedic Medical practice guidelines. We do not promote exaggerated claims, panaceas, or instantaneous cures. Every consultation is conducted with clinical humility and transparency.
            </p>
          </div>

          {/* Consultation Schedule Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-ivory-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold font-heading text-forest-900">
                Consultation Timings in Nellore
              </h3>
              <p className="text-xs sm:text-sm text-forest-700 mt-1">
                Monday to Saturday: 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM | Sunday: 9:30 AM – 1:00 PM
              </p>
              <p className="text-xs text-sage-800 font-semibold mt-1">
                Opposite Children&apos;s Park, Trunk Road, Nellore, AP
              </p>
            </div>
            <Link
              href="/book"
              className="shrink-0 px-6 py-3.5 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-sm shadow-md transition-colors"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
