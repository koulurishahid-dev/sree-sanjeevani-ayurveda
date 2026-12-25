import React from "react";
import Link from "next/link";
import { Shield, Clock, HeartPulse, FileText, Calendar, Phone, Car } from "lucide-react";

export const metadata = {
  title: "Patient Information & Visit Guide | Sree Sanjeevani Ayurveda Vaidyasala Nellore",
  description:
    "Everything you need to know before visiting Dr. Khaja Mastan in Nellore. Preparation for Nadi Pariksha, clinic policies, OPD timings, and parking details.",
};

export default function PatientInfoPage() {
  return (
    <div className="bg-ivory min-h-screen pb-16">
      <section className="bg-forest-900 text-white py-12 sm:py-16 border-b border-forest-800">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-turmeric-300 bg-forest-950/70 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-turmeric-400/40">
              Patient Guidance · Nellore
            </span>
            <h1 className="font-heading font-semibold text-white">
              Patient Information &amp; Visit Guide
            </h1>
            <p className="text-base sm:text-lg text-ivory-200/90 mt-3 leading-relaxed">
              Practical guidance on preparing for your consultation, clinic timings, and privacy policies at Sree Sanjeevani Ayurveda Vaidyasala.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-card border border-ivory-300 p-6 shadow-card space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                <Clock className="w-5 h-5 text-forest-900" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-ink-heading">
                OPD Timings
              </h2>
              <p className="text-sm text-ink-body leading-relaxed">
                Mon–Sat: 9:00 AM – 10:00 PM · Sunday: 9:00 AM – 10:30 PM. Listed as Open 24 Hours on Google Maps. Please call ahead to confirm doctor availability.
              </p>
            </div>

            <div className="bg-white rounded-card border border-ivory-300 p-6 shadow-card space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                <FileText className="w-5 h-5 text-forest-900" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-ink-heading">
                What to Bring
              </h2>
              <p className="text-sm text-ink-body leading-relaxed">
                Please bring physical copies of any previous prescriptions, X-rays, or medical reports directly to your in-person consultation.
              </p>
            </div>

            <div className="bg-white rounded-card border border-ivory-300 p-6 shadow-card space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                <Shield className="w-5 h-5 text-forest-900" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-ink-heading">
                Patient Privacy
              </h2>
              <p className="text-sm text-ink-body leading-relaxed">
                We do not collect sensitive lab reports or medical scans through online forms. All health history is discussed confidentially in person.
              </p>
            </div>

            <div className="bg-white rounded-card border border-ivory-300 p-6 shadow-card space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-forest-900" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-ink-heading">
                Consultation Process
              </h2>
              <p className="text-sm text-ink-body leading-relaxed">
                Every visit begins with individualized <em className="italic">Nadi Pariksha</em> (pulse examination) and dosha assessment under Dr. Khaja Mastan, B.A.M.S.
              </p>
            </div>

            <div className="bg-white rounded-card border border-ivory-300 p-6 shadow-card space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                <Car className="w-5 h-5 text-forest-900" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-ink-heading">
                Parking &amp; Payment
              </h2>
              <p className="text-sm text-ink-body leading-relaxed">
                On-site customer parking is available at James Garden, beside Navata Transport. Cash payments are accepted.
              </p>
            </div>

            <div className="bg-forest-900 text-white rounded-card p-6 shadow-card flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h2 className="text-xl font-heading font-semibold text-white">
                  Ready to Visit?
                </h2>
                <p className="text-sm text-ivory-200/90 leading-relaxed">
                  Book your preferred time slot online or call us to confirm doctor availability.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/book"
                  className="btn-lift inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-turmeric-500 text-forest-950 font-semibold text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Slot</span>
                </Link>
                <a
                  href="tel:+917075649399"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-950/70 border border-turmeric-400/40 text-white font-semibold text-sm"
                >
                  <Phone className="w-4 h-4 text-turmeric-400" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
