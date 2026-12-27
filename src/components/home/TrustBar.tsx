"use client";

import React from "react";
import { Stethoscope, Activity, Sparkles, Video } from "lucide-react";

const trustItems = [
  {
    icon: Stethoscope,
    title: "Established 2008",
    subtitle: "Ayurvedic Hospital · Nellore",
  },
  {
    icon: Activity,
    title: "4.9★ Google & Justdial",
    subtitle: "Chronic Pain & Joint Relief",
  },
  {
    icon: Sparkles,
    title: "Keraliya Panchakarma",
    subtitle: "Ortho, Neuro & Detox Care",
  },
  {
    icon: Video,
    title: "Parking & Cash",
    subtitle: "OPD 9 AM–10 PM · Call Ahead",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Clinic Credentials"
      className="bg-ivory-200 border-b border-ivory-300 py-5"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex md:grid md:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-1 md:pb-0">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="snap-start shrink-0 w-[72%] sm:w-[46%] md:w-auto flex items-center gap-3 bg-white px-4 py-3 rounded-card border border-ivory-300 shadow-xs"
              >
                <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-forest-900" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink-heading leading-tight truncate">
                    {item.title}
                  </div>
                  <div className="text-sm text-ink-body leading-tight truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
