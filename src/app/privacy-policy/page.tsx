import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and patient data protection practices for our Ayurvedic clinic in Nellore, Andhra Pradesh.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { url: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy & Healthcare Data Notice
          </h1>
          <p className="text-xs sm:text-sm text-sage-200 mt-2">
            Last Updated: March 2026 • In Compliance with the Digital Personal Data Protection Act (DPDPA), India
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-card p-6 sm:p-12 border border-ivory-300 shadow-sm space-y-8 text-forest-900 text-xs sm:text-sm leading-relaxed">
          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-forest-600" />
              <span>1. Overview and Commitment to Patient Privacy</span>
            </h2>
            <p>
              At <strong>Sree Sanjeevani Ayurvedha Vaidyalayam</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Clinic&rdquo;), located in Nellore, Andhra Pradesh, under the medical direction of <strong>Dr. Khaja Mastan</strong>, we respect the fundamental right to privacy of every individual who visits our website or seeks Ayurvedic consultation.
            </p>
            <p>
              This Privacy Policy explains the specific data we collect, why we collect it, how it is secured, and your rights concerning your personal information in accordance with applicable Indian legislation, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act (DPDPA), 2023.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-forest-600" />
              <span>2. Information We Collect</span>
            </h2>
            <p>We maintain strict data minimization principles. We only collect the minimal personal data required to arrange your clinical appointment:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-forest-800">
              <li><strong>Patient Identity:</strong> Full Name.</li>
              <li><strong>Contact Information:</strong> Active phone number (for appointment slot confirmation and SMS/WhatsApp reminders) and optional email address.</li>
              <li><strong>Appointment Preference:</strong> Requested therapy/service, preferred date, and preferred time window.</li>
              <li><strong>Non-Sensitive Note:</strong> Any general non-confidential preference you choose to share (no diagnostic reports or confidential medical history).</li>
            </ul>
          </div>

          {/* Section 3: Sensitive Medical Information Notice */}
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 space-y-2">
            <div className="font-bold text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-700" />
              <span>3. Strict Policy on Sensitive Health Data & Medical Records</span>
            </div>
            <p>
              <strong>We do NOT ask for, require, or accept sensitive personal health records, diagnostic scan documents, or confidential medical histories via public web forms or open WhatsApp chats.</strong>
            </p>
            <p>
              All confidential medical histories, previous prescriptions, and lab tests must be brought in physical format directly to your face-to-face consultation with Dr. Khaja Mastan. In-clinic consultations are protected by classical physician-patient confidentiality.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              4. Purpose of Data Processing
            </h2>
            <p>Your details are processed strictly for the following operational reasons:</p>
            <ul className="list-disc pl-5 space-y-1 text-forest-800">
              <li>Generating and managing your appointment booking reference number.</li>
              <li>Preventing duplicate bookings and ensuring clinical slot availability.</li>
              <li>Transmitting booking confirmation notices and schedule adjustments via phone or SMS.</li>
              <li>Internal administrative record keeping and regulatory compliance.</li>
            </ul>
            <p>
              We <strong>never sell, lease, or commercially trade</strong> patient contact details to third-party telemarketers, insurance brokers, or pharmaceutical marketers.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              5. Data Security and Retention
            </h2>
            <p>
              Administrative access to the clinic dashboard is password-protected for authorized clinic staff. Online appointment submissions are minimized to name, mobile number, and preferred slot. When a dedicated Supabase database is connected, Row Level Security (RLS) policies defined in our database schema restrict record access to authorized administrators.
            </p>
            <p>
              Appointment booking requests are retained only for the duration necessary to satisfy operational follow-up and statutory clinical audit requirements, following which digital identifiers are securely purged or anonymized.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-heading text-forest-900">
              6. Your Rights
            </h2>
            <p>
              Under Indian law, you have the right to request access to the personal data we hold about you, request corrections to inaccurate entries, or request erasure of non-statutory booking records. To exercise these rights, please contact our clinic reception at:
            </p>
            <div className="p-4 rounded-xl bg-ivory-100 text-xs space-y-1">
              <div><strong>Clinic Data Officer:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam</div>
              <div><strong>Email:</strong> care@sreesanjeevani.in</div>
              <div><strong>Phone:</strong> +91 70756 49399</div>
              <div><strong>Address:</strong> Door No. 15/02/12, James Garden, Beside Navata Transport, Opp. Ward Sachivalayam, Near Atmakur Bus Stand, Nellore Bazar, Nellore, Andhra Pradesh 524001</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
