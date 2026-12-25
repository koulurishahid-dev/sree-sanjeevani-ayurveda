"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Navigation,
  ExternalLink,
  ShieldAlert,
  Send,
  CheckCircle2,
} from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  const [formSent, setFormSent] = useState(false);
  const [inquiry, setInquiry] = useState({
    name: "",
    phone: "",
    subject: "General Consultation Enquiry",
    message: "",
  });

  const whatsappGeneralUrl = buildWhatsAppLink(
    "917075649399",
    "Namaste Dr. Khaja Mastan, I am reaching out through the website to inquire about clinic timings and consultation appointments in Nellore."
  );

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-16 sm:py-24 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34D399_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950 px-4 py-1.5 rounded-full inline-block mb-3 border border-emerald-400/40">
              Clinic Location & Reach • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Contact & Location Details
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-4 leading-relaxed">
              We welcome you to Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore, Andhra Pradesh. Here are our complete visiting hours, route directions, and direct communication channels.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Clean Green & White Layout */}
      <section className="py-16 bg-forest-50/30">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Clinic Contact Details & Map */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white p-8 rounded-3xl border-2 border-emerald-100 shadow-card space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Physical Clinic Address
                  </span>
                  <h2 className="text-2xl font-bold font-heading text-forest-950 mt-1">
                    Sree Sanjeevani Ayurveda Vaidyasala
                  </h2>
                  <p className="text-xs text-emerald-800 mt-0.5 font-medium">
                    Also listed as Sree Sanjeevani Ayurveda Vaidyalayam · Est. 2008
                  </p>
                  <p className="text-xs text-emerald-700 mt-1 font-bold">
                    Dr. Khaja Mastan • B.A.M.S.
                  </p>
                </div>

                {/* Address Card */}
                <div className="p-4 rounded-2xl bg-forest-50 border border-emerald-200 flex items-start gap-3.5">
                  <MapPin className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-forest-950 leading-relaxed">
                    <div className="font-bold">Nellore Clinic Landmark (Est. 2008):</div>
                    <div>Door No. 15/02/12, James Garden (Zemsgarden), Beside Navata Transport,</div>
                    <div>Opp. Ward Sachivalayam, Near Atmakur Bus Stand, Nellore Bazar,</div>
                    <div>Ramamurthy Nagar, Nellore, Andhra Pradesh 524001, India</div>
                  </div>
                </div>

                {/* Direct buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+917075649399"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-forest-950 hover:bg-forest-900 text-white font-bold text-sm transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Call: +91 70756 49399</span>
                  </a>

                  <a
                    href={whatsappGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all shadow-emerald"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>

                {/* Email and Hours */}
                <div className="pt-4 border-t border-emerald-100 space-y-3 text-xs sm:text-sm text-forest-900">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    <span>Email: care@sreesanjeevani.in</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 text-xs">
                      <div>
                        <strong>Google Maps:</strong> Open 24 Hours
                      </div>
                      <div>
                        <strong>OPD (Mon – Sat):</strong> 9:00 AM – 10:00 PM
                      </div>
                      <div>
                        <strong>OPD (Sunday):</strong> 9:00 AM – 10:30 PM
                      </div>
                      <div className="text-emerald-800 pt-1">
                        Call ahead to confirm doctor availability. On-site customer parking available; cash payments accepted.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps & Justdial links */}
                <div className="pt-2 space-y-2.5">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurveda+Vaidyalayam+Beside+Navata+Transport+James+Garden+Nellore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl border-2 border-emerald-200 text-forest-950 hover:bg-forest-50 transition-colors text-xs font-bold"
                  >
                    <div className="flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-emerald-600" />
                      <span>Open in Google Maps / GPS Navigation</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-emerald-600" />
                  </a>
                  <a
                    href="https://www.justdial.com/Nellore/Sree-Sanjeevani-Ayurveda-Vaidyalayam-Beside-Navatha-Transport-Nellore-Bazar/9999PX861-X861-220415115613-L3C2_BZDET"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl border-2 border-turmeric-300 bg-turmeric-50/50 text-forest-950 hover:bg-turmeric-50 transition-colors text-xs font-bold"
                  >
                    <span>⭐ View Verified Listing on Justdial (4.9/5 · 97+ Reviews)</span>
                    <ExternalLink className="w-4 h-4 text-turmeric-700" />
                  </a>
                </div>
              </div>

              {/* Emergency Alert Banner */}
              <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Emergency Guidance:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam provides outpatient Ayurvedic consultations and planned Panchakarma therapies. We do NOT provide 24/7 critical trauma or emergency casualty care. In life-threatening emergencies, please immediately visit the nearest general hospital emergency department in Nellore.
                </div>
              </div>
            </div>

            {/* Right Column: General Inquiry Form */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 rounded-3xl border-2 border-emerald-100 shadow-card">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                  General Inquiries
                </span>
                <h3 className="text-2xl font-bold font-heading text-forest-950 mt-2">
                  Send a General Message
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 mt-1 mb-6">
                  For formal appointment slots, please use our dedicated{" "}
                  <Link href="/book" className="text-emerald-700 font-bold underline">
                    Booking System
                  </Link>.
                </p>

                {formSent ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="text-base font-bold text-forest-950">
                      Message Received
                    </h4>
                    <p className="text-xs text-forest-800">
                      Thank you for contacting Sree Sanjeevani Ayurvedha Vaidyalayam. Our clinic desk will review your inquiry shortly.
                    </p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="px-5 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-emerald"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9848012345"
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1">
                        Inquiry Subject
                      </label>
                      <select
                        value={inquiry.subject}
                        onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="General Consultation Enquiry">General Consultation Enquiry</option>
                        <option value="Kerala Panchakarma Packages">Kerala Panchakarma Packages</option>
                        <option value="Joint & Spine Pain Relief">Joint & Spine Pain Relief</option>
                        <option value="Clinic Directions / Timing">Clinic Directions / Timing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Brief inquiry message. Please do NOT paste private lab reports."
                        value={inquiry.message}
                        onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="text-[11px] text-emerald-800 mt-1 font-medium">
                        🔒 Medical confidentiality: Sensitive medical files should be brought to in-person consultation only.
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4 text-emerald-200" />
                      <span>Send Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
