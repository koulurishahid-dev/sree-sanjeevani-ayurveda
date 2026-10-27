import React from "react";
import Link from "next/link";
import FAQSection from "@/components/home/FAQSection";
import { Shield, Clock, HeartPulse, FileText, CheckCircle2, Calendar, Phone, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Patient Information & Consultation Guide | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Everything you need to know before visiting Dr. Jamal Khan in Nellore. Nadi Pariksha preparation, consultation process, and frequently asked questions.",
};

export default function PatientInfoPage() {
  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Header */}
      <section className="bg-forest-900 text-white py-14 sm:py-20 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#6EE7B7_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-mint-300 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-emerald-500/40">
              Patient Guidance • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Patient Information & FAQ Guide
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-3 leading-relaxed">
              Transparent guidance on what to expect, how to prepare for your pulse examination, and clinic policies.
            </p>
          </div>
        </div>
      </section>

      {/* Patient Guidance & FAQs */}
      <FAQSection />
    </div>
  );
}
