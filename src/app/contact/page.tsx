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
    "919440285678",
    "Namaste Dr. Jamal Khan, I am reaching out through the website to inquire about clinic timings and consultation appointments in Nellore."
  );

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="bg-ivory-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-forest-700">
              Clinic Location & Reach • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50">
              Contact & Location Details
            </h1>
            <p className="text-base sm:text-lg text-ivory-200 mt-4 leading-relaxed">
              We welcome you to Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore, Andhra Pradesh. Here are our complete visiting hours, route directions, and direct communication channels.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Clinic Contact Details & Map */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-card space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sage-800">
                    Physical Clinic Address
                  </span>
                  <h2 className="text-2xl font-bold font-heading text-forest-900 mt-1">
                    Sree Sanjeevani Ayurvedha Vaidyalayam
                  </h2>
                  <p className="text-xs text-forest-600 mt-1 font-medium">
                    Dr. Jamal Khan • B.A.M.S.
                  </p>
                </div>

                {/* Address Card */}
                <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 flex items-start gap-3.5">
                  <MapPin className="w-6 h-6 text-forest-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-forest-900 leading-relaxed">
                    <div className="font-bold">Nellore Clinic Landmark:</div>
                    <div>Trunk Road, Opposite Children&apos;s Park, Near Old Bus Stand,</div>
                    <div>Nellore, Andhra Pradesh 524001, India</div>
                  </div>
                </div>

                {/* Direct buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+919440285678"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-semibold text-sm transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-gold-400" />
                    <span>Call: +91 94402 85678</span>
                  </a>

                  <a
                    href={whatsappGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>

                {/* Email and Hours */}
                <div className="pt-4 border-t border-ivory-200 space-y-3 text-xs sm:text-sm text-forest-800">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-forest-600" />
                    <span>Email: care@sreesanjeevani.in</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 text-xs">
                      <div>
                        <strong>Mon – Sat:</strong> 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM
                      </div>
                      <div>
                        <strong>Sunday:</strong> 9:30 AM – 1:00 PM (Morning session only)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps link */}
                <div className="pt-2">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurvedha+Vaidyalayam+Nellore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl border border-forest-600 text-forest-800 hover:bg-forest-50 transition-colors text-xs font-semibold"
                  >
                    <div className="flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-forest-600" />
                      <span>Open in Google Maps / GPS Navigation</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-forest-500" />
                  </a>
                </div>
              </div>

              {/* Emergency Alert Banner */}
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Emergency Guidance:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam provides outpatient Ayurvedic consultations and planned Panchakarma therapies. We do NOT provide 24/7 critical trauma or emergency casualty care. In life-threatening emergencies, please immediately visit the nearest general hospital emergency department in Nellore.
                </div>
              </div>
            </div>

            {/* Right Column: General Inquiry Form */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-card">
                <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full">
                  General Inquiries
                </span>
                <h3 className="text-2xl font-bold font-heading text-forest-900 mt-2">
                  Send a General Message
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 mt-1 mb-6">
                  For formal appointment slots, please use our dedicated{" "}
                  <Link href="/book" className="text-forest-800 font-bold underline">
                    Booking System
                  </Link>.
                </p>

                {formSent ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="text-base font-bold text-forest-900">
                      Message Received
                    </h4>
                    <p className="text-xs text-forest-700">
                      Thank you for contacting Sree Sanjeevani Ayurvedha Vaidyalayam. Our clinic desk will review your inquiry shortly.
                    </p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="px-4 py-2 rounded-full bg-forest-600 text-white text-xs font-bold"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9848012345"
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1">
                        Inquiry Subject
                      </label>
                      <select
                        value={inquiry.subject}
                        onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400"
                      >
                        <option value="General Consultation Enquiry">General Consultation Enquiry</option>
                        <option value="Kerala Panchakarma Packages">Kerala Panchakarma Packages</option>
                        <option value="Joint & Spine Pain Relief">Joint & Spine Pain Relief</option>
                        <option value="Clinic Directions / Timing">Clinic Directions / Timing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Brief inquiry message. Please do NOT paste private lab reports."
                        value={inquiry.message}
                        onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400"
                      />
                      <div className="text-[11px] text-sage-800 mt-1">
                        🔒 Medical confidentiality: Sensitive medical files should be brought to in-person consultation only.
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4 text-gold-400" />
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
