"use client";

import React, { useState, useEffect } from "react";
import { Star, ShieldCheck } from "lucide-react";
import { Testimonial } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import Reveal from "@/components/ui/Reveal";

export default function VerifiedFeedbackSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getTestimonials();
      setTestimonials(data.filter((t) => t.is_verified));
      setLoading(false);
    }
    load();
  }, []);

  if (!loading && testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-20 bg-ivory-200 border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block mb-3">
              Patient Stories
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Verified Patient Feedback
            </h2>
            <p className="text-base text-ink-body mt-2">
              Patients frequently highlight relief from chronic pain, paralysis, and joint mobility issues.
            </p>
            <a
              href="https://www.justdial.com/Nellore/Sree-Sanjeevani-Ayurveda-Vaidyalayam-Beside-Navatha-Transport-Nellore-Bazar/9999PX861-X861-220415115613-L3C2_BZDET"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-turmeric-300 text-sm font-semibold text-ink-heading hover:bg-turmeric-50 transition-colors shadow-xs"
            >
              <Star className="w-4 h-4 fill-turmeric-500 text-turmeric-500" />
              <span>4.9 / 5 Rating on Google &amp; Justdial</span>
            </a>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-56 rounded-card bg-white/70 animate-pulse border border-ivory-300"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((item, idx) => {
              const initials = item.patient_initials
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <article className="bg-white p-6 rounded-card border border-ivory-300 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex text-turmeric-500" aria-label={`${item.rating} out of 5 stars`}>
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-900 bg-ivory-100 px-2.5 py-0.5 rounded-full border border-ivory-300">
                          <ShieldCheck className="w-3.5 h-3.5 text-forest-900" />
                          <span>Verified on Google</span>
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-ink-body leading-relaxed line-clamp-3">
                        &ldquo;{item.feedback_text}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-ivory-200 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-forest-900 text-white font-semibold text-xs flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-ink-heading truncate">
                          {item.patient_initials}
                        </div>
                        <div className="text-xs text-ink-body truncate">
                          {item.location}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-sm text-ink-body text-center">
          Individual outcomes vary based on <em className="italic">Prakriti</em> (constitution), chronicity, and adherence to <em className="italic">Ahara-Vihara</em> (diet and lifestyle).
        </p>
      </div>
    </section>
  );
}
