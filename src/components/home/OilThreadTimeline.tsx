"use client";

import React, { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

const STAGES = [
  {
    step: "01",
    name_en: "Purvakarma",
    name_te: "పూర్వకర్మ",
    sub_en: "Preparatory Oleation & Steam",
    sub_te: "స్నేహనం & స్వేదనం",
    desc_en:
      "Warm medicated herbal oils (Snehana) and gentle herbal steam (Swedana) prepare the body tissues before deeper cleansing.",
    desc_te:
      "వెచ్చని ఔషధ తైల మర్దన (స్నేహనం) మరియు మూలికా ఆవిరి (స్వేదనం) ద్వారా శరీరాన్ని చికిత్సకు సిద్ధం చేస్తారు.",
  },
  {
    step: "02",
    name_en: "Pradhanakarma",
    name_te: "ప్రధానకర్మ",
    sub_en: "Classical Bio-Purification",
    sub_te: "ప్రధాన శుద్ధి ప్రక్రియలు",
    desc_en:
      "Targeted Ayurvedic cleansing therapies prescribed strictly according to your constitution and monitored by the physician.",
    desc_te:
      "డాక్టర్ పర్యవేక్షణలో రోగి ప్రకృతికి అనుగుణంగా శాస్త్రీయ పంచకర్మ శుద్ధి చికిత్సలు నిర్వహిస్తారు.",
  },
  {
    step: "03",
    name_en: "Paschatkarma",
    name_te: "పశ్చాత్కర్మ",
    sub_en: "Diet & Gentle Recovery",
    sub_te: "ఆహారం & పునరుజ్జీవనం",
    desc_en:
      "Personalized light diet (Samsarjana Krama), daily routine guidance, and rest to support digestion and steady recovery.",
    desc_te:
      "జీర్ణశక్తి మరియు బలాన్ని తిరిగి పొందడానికి తేలికపాటి ఆహార నియమాలు మరియు విశ్రాంతి సూచనలు.",
  },
];

export default function OilThreadTimeline() {
  const { language } = useLanguage();
  const isTe = language === "te";
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !pathRef.current) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled || !sectionRef.current || !pathRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const path = pathRef.current;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        ctx = gsap.context(() => {
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          });
        }, sectionRef);
      } catch {
        // Fallback: leave static gold thread visible
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="panchakarma-timeline-heading"
      className="bg-white py-14 sm:py-20 border-b border-ivory-300 relative overflow-hidden"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-brass uppercase tracking-wider mb-2">
            {isTe ? "పంచకర్మ విధానం" : "Keraliya Panchakarma"}
          </p>
          <h2
            id="panchakarma-timeline-heading"
            className="font-heading font-semibold text-forest-950"
          >
            {isTe ? "మూడు దశల చికిత్సా విధానం" : "The Three Stages of Panchakarma"}
          </h2>
          <p className="text-base text-ink-body mt-2">
            {isTe
              ? "ప్రశాంతంగా, క్రమపద్ధతిలో సాగే సంప్రదాయ ఆయుర్వేద చికిత్స."
              : "A calm, step-by-step classical sequence followed at our Nellore clinic."}
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Signature Gold Oil Thread SVG (left-aligned on mobile, centered on desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 8 420"
            preserveAspectRatio="none"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-2 h-[calc(100%-16px)] pointer-events-none"
          >
            {/* Subtle base rail */}
            <path d="M4 0 L4 420" stroke="#E0E9DA" strokeWidth="2.5" />
            {/* Animated Sesame Oil Gold thread */}
            <path
              ref={pathRef}
              d="M4 0 L4 420"
              stroke="#C8921E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-8 sm:space-y-12">
            {STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-10 items-center`}
              >
                {/* Brass/Gold Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full bg-forest-950 border-2 border-turmeric-500 text-turmeric-300 font-heading font-semibold text-sm flex items-center justify-center z-10"
                >
                  {stage.step}
                </div>

                <div
                  className={`bg-mist rounded-card border border-ivory-300 p-6 shadow-xs ${
                    idx % 2 === 0
                      ? "md:col-start-1 md:text-right"
                      : "md:col-start-2 md:text-left"
                  }`}
                >
                  <p className="text-sm font-semibold text-brass">
                    {isTe ? stage.sub_te : stage.sub_en}
                  </p>
                  <h3 className="text-2xl font-heading font-semibold text-forest-950 mt-0.5">
                    {isTe ? stage.name_te : stage.name_en}
                  </h3>
                  <p className="text-base text-ink-body mt-2 leading-relaxed">
                    {isTe ? stage.desc_te : stage.desc_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
