"use client";

import React from "react";
import { Star, ExternalLink } from "lucide-react";

const JUSTDIAL_URL =
  "https://www.justdial.com/Nellore/Sree-Sanjeevani-Ayurveda-Vaidyalayam-Beside-Navatha-Transport-Nellore-Bazar/9999PX861-X861-220415115613-L3C2_BZDET";

export default function VerifiedFeedbackSection() {
  return (
    <section className="py-12 sm:py-16 bg-ivory-200 border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center bg-white rounded-card border border-ivory-300 shadow-card p-6 sm:p-10 space-y-4">
          <div className="flex items-center justify-center gap-1 text-turmeric-500" aria-label="4.9 out of 5 stars on Justdial">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>

          <h2 className="font-heading font-semibold text-ink-heading">
            Patient Ratings
          </h2>

          <p className="text-base text-ink-body leading-relaxed">
            Rated <strong className="text-ink-heading">4.9 / 5</strong> based on public listings on <strong className="text-ink-heading">Justdial</strong> (97+ ratings). Read real patient experiences directly on the listing page.
          </p>

          <a
            href={JUSTDIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lift min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald"
          >
            <span>View Ratings on Justdial</span>
            <ExternalLink className="w-4 h-4 text-turmeric-400" />
          </a>

          <p className="text-xs text-ink-body pt-2 border-t border-ivory-200">
            Individual outcomes vary based on <em className="italic">Prakriti</em> (constitution), age, and adherence to prescribed diet and lifestyle.
          </p>
        </div>
      </div>
    </section>
  );
}
