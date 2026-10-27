"use client";

import React, { useState, useEffect } from "react";
import { Star, ShieldCheck, Heart, Info } from "lucide-react";
import { Testimonial } from "@/lib/types";
import { clinicStore } from "@/lib/store";

export default function VerifiedFeedbackSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getTestimonials();
      setTestimonials(data.filter((t) => t.is_verified));
    }
    load();
  }, []);

  return (
    <section className="py-20 bg-forest-50/40 border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Patient Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-forest-950">
            Verified Patient Feedback
          </h2>
          <p className="text-sm sm:text-base text-forest-800 mt-2">
            Real experiences shared by patients who received authentic Ayurvedic consultation and Panchakarma therapies at our Nellore clinic.
          </p>
        </div>

        {/* Feedback Cards Grid: Clean White with Emerald Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Stars and Verification Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex text-emerald-600">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-forest-900 italic leading-relaxed">
                  &ldquo;{item.feedback_text}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-emerald-50">
                <div className="text-xs font-bold text-forest-950">
                  {item.patient_initials}
                </div>
                <div className="text-[11px] text-emerald-800 font-medium">
                  {item.location}
                </div>
                {item.treatment_received && (
                  <div className="text-[11px] font-bold text-emerald-700 mt-1">
                    Therapy: {item.treatment_received}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Disclaimer on Reviews */}
        <div className="mt-10 max-w-2xl mx-auto p-4 rounded-2xl bg-white border border-emerald-200 text-center flex items-center justify-center gap-2 text-xs text-forest-800 shadow-xs">
          <Info className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            <strong className="text-forest-950">Please Note:</strong> Individual responses to Ayurvedic therapies depend upon chronicity, body constitution (*Prakriti*), and strict adherence to recommended diet (*Ahara-Vihara*).
          </span>
        </div>
      </div>
    </section>
  );
}
