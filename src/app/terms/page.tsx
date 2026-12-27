import React from "react";
import Link from "next/link";
import { FileText, AlertTriangle, ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms and Conditions | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Terms and Conditions governing clinic appointments and website usage for Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore.",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory-50 min-h-screen pb-20">
      <div className="bg-forest-900 text-ivory-50 py-14 border-b border-forest-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-turmeric-300 hover:text-white mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-semibold font-heading text-ivory-50">
            Terms & Conditions of Service
          </h1>
          <p className="text-xs sm:text-sm text-sage-200 mt-2">
            Effective Date: March 2026 • Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-card p-6 sm:p-12 border border-ivory-300 shadow-sm space-y-8 text-forest-900 text-xs sm:text-sm leading-relaxed">
          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-forest-600" />
              <span>1. Agreement to Terms</span>
            </h2>
            <p>
              By accessing the website of <strong>Sree Sanjeevani Ayurvedha Vaidyalayam</strong> (&ldquo;Website&rdquo;) or submitting an appointment reservation request, you acknowledge that you have read, understood, and agreed to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using this website.
            </p>
          </div>

          {/* Section 2: Medical Disclaimer */}
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 space-y-2">
            <div className="font-bold text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>2. Statutory Medical Disclaimer & No Guarantee of Cure</span>
            </div>
            <p>
              <strong>2.1 Non-Substitute for Individual Clinical Examination:</strong> All educational content, articles, videos, and therapy overviews presented on this website are provided strictly for general public awareness regarding Ayurvedic traditions. They do not constitute an individualized medical diagnosis, clinical prescription, or doctor-patient contract.
            </p>
            <p>
              <strong>2.2 Variable Clinical Prognosis:</strong> Ayurvedic therapies, including Keraliya Panchakarma, produce individualized results that differ from person to person depending on constitutional factors (*Prakriti*), chronological age, chronicity of disorder, and disciplined adherence to dietary advice (*Ahara-Vihara*). In compliance with the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 and AYUSH regulatory frameworks, <strong>the clinic makes no claims of miraculous, overnight, or 100% guaranteed cures.</strong>
            </p>
          </div>

          {/* Section 3: Appointment Booking Rules */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              3. Appointment Requests and Slot Allocations
            </h2>
            <p>
              Submitting an online appointment request reserves a provisional slot. The appointment becomes finalized once verified by clinic reception via phone call or SMS confirmation.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-forest-800">
              <li><strong>Timely Arrival:</strong> Patients are requested to report to the clinic reception in Nellore at least 10 minutes prior to their scheduled slot.</li>
              <li><strong>Rescheduling & Cancellation:</strong> If you are unable to attend, please notify the clinic at least 4 hours in advance so that your slot can be offered to waiting patients.</li>
              <li><strong>Duplicate Prevention:</strong> The system automatically rejects repeated identical requests for the same date and time window to maintain orderly clinical schedules.</li>
            </ul>
          </div>

          {/* Section 4: Emergency Medical Limitation */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              4. Emergency Services Limitation
            </h2>
            <p>
              Sree Sanjeevani Ayurvedha Vaidyalayam is an outpatient Ayurvedic wellness and clinical Panchakarma establishment. We <strong>do not operate an emergency intensive care unit (ICU) or acute trauma casualty department</strong>. If you or a loved one experiences acute chest pain, sudden paralysis, severe respiratory distress, or catastrophic injury, please proceed immediately to the nearest tertiary emergency hospital.
            </p>
          </div>

          {/* Section 5: Jurisdiction */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              5. Governing Law and Jurisdiction
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of the Republic of India. Any legal dispute or controversy arising out of or relating to these terms shall be subject to the exclusive jurisdiction of the competent courts located in <strong>Nellore, Andhra Pradesh, India</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
