"use client";

import React, { useState, useEffect } from "react";
import { Testimonial } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { Star, ShieldCheck, Check, X, Plus } from "lucide-react";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const loadTestimonials = async () => {
    const data = await clinicStore.getTestimonials();
    setTestimonials(data);
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const handleToggleVerify = async (item: Testimonial) => {
    await clinicStore.toggleTestimonialStatus(item.id, !item.is_verified);
    loadTestimonials();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-heading text-forest-900">
          Approved Patient Testimonials
        </h2>
        <p className="text-xs text-forest-600 mt-1">
          Review and approve authorized patient experiences. Fabricated or exaggerated cure claims are strictly prohibited.
        </p>
      </div>

      <div className="bg-white rounded-card border border-ivory-300 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs text-forest-900">
          <thead className="bg-ivory-100 border-b border-ivory-300 uppercase tracking-wider text-[11px] text-forest-800 font-bold">
            <tr>
              <th className="px-5 py-4">Patient & Location</th>
              <th className="px-4 py-4">Treatment Received</th>
              <th className="px-4 py-4">Rating</th>
              <th className="px-4 py-4">Feedback Text</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ivory-200">
            {testimonials.map((t) => (
              <tr key={t.id} className="hover:bg-ivory-50/70 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-bold text-sm text-forest-900">{t.patient_initials}</div>
                  <div className="text-[11px] text-sage-800">{t.location}</div>
                </td>

                <td className="px-4 py-4">
                  <span className="font-medium text-forest-800">{t.treatment_received}</span>
                </td>

                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex text-gold-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </td>

                <td className="px-4 py-4 max-w-sm">
                  <p className="text-[11px] text-forest-700 italic line-clamp-2">
                    &ldquo;{t.feedback_text}&rdquo;
                  </p>
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      t.is_verified
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : "bg-gray-100 text-gray-700 border border-gray-300"
                    }`}
                  >
                    {t.is_verified ? "Approved" : "Hidden"}
                  </span>
                </td>

                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => handleToggleVerify(t)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      t.is_verified
                        ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                    }`}
                  >
                    {t.is_verified ? "Hide from Site" : "Approve & Show"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
