"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type BodyAreaId = "neck" | "back" | "knee" | "stress";

interface BodyAreaInfo {
  id: BodyAreaId;
  label_en: string;
  label_te: string;
  therapy_en: string;
  therapy_te: string;
  summary_en: string;
  summary_te: string;
  serviceSlug: string;
  cx: number;
  cy: number;
}

const BODY_AREAS: BodyAreaInfo[] = [
  {
    id: "stress",
    label_en: "Stress & Sleep",
    label_te: "ఒత్తిడి & నిద్ర",
    therapy_en: "Shirodhara Therapy",
    therapy_te: "శిరోధార చికిత్స",
    summary_en:
      "Continuous gentle pouring of warm medicated sesame oil on the forehead to calm the nervous system and support restful sleep.",
    summary_te:
      "నుదుటిపై వెచ్చని ఔషధ తైలం ధారగా పోయడం ద్వారా మనస్సును ప్రశాంతపరిచి, మంచి నిద్రకు తోడ్పడుతుంది.",
    serviceSlug: "shirodhara-therapy",
    cx: 100,
    cy: 42,
  },
  {
    id: "neck",
    label_en: "Neck Pain",
    label_te: "మెడ నొప్పి",
    therapy_en: "Greeva Vasti & Nasyam",
    therapy_te: "గ్రీవ బస్తి & నస్యం",
    summary_en:
      "Warm herbal oil pooled gently over the cervical region to ease stiffness from spondylitis and desk posture.",
    summary_te:
      "స్పాండిలైటిస్ మరియు మెడ బిగుసుకుపోవడాన్ని తగ్గించడానికి మెడపై వెచ్చని ఔషధ తైల చికిత్స.",
    serviceSlug: "kati-vasti-spine-care",
    cx: 100,
    cy: 78,
  },
  {
    id: "back",
    label_en: "Back Pain",
    label_te: "నడుము నొప్పి",
    therapy_en: "Kati Vasti & Elakizhi",
    therapy_te: "కటి బస్తి & ఎలకిళి",
    summary_en:
      "Focused warm medicated oil retention on the lower spine combined with herbal poultice massage to support mobility.",
    summary_te:
      "నడుము భాగంలో వెచ్చని ఔషధ తైలం నిలుపుదల మరియు మూలికా పొట్ల మర్దన ద్వారా నొప్పి ఉపశమనానికి తోడ్పాటు.",
    serviceSlug: "kati-vasti-spine-care",
    cx: 100,
    cy: 158,
  },
  {
    id: "knee",
    label_en: "Knee & Joint Pain",
    label_te: "మోకాలి & కీళ్ల నొప్పి",
    therapy_en: "Janu Vasti & Abhyanga",
    therapy_te: "జాను బస్తి & అభ్యంగనం",
    summary_en:
      "Traditional Keraliya knee-oil pooling and warm full-body oleation to nourish joints and support comfortable movement.",
    summary_te:
      "కీళ్ల దృఢత్వం మరియు కదలికల సౌలభ్యం కోసం సంప్రదాయ కేరళ తైల చికిత్స.",
    serviceSlug: "janu-vasti-arthritis-care",
    cx: 82,
    cy: 248,
  },
];

export default function WhereDoesItHurt() {
  const { language } = useLanguage();
  const isTe = language === "te";
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<BodyAreaId>("knee");

  const activeArea = BODY_AREAS.find((a) => a.id === selectedId) || BODY_AREAS[0];

  return (
    <section
      id="where-does-it-hurt"
      aria-labelledby="body-guide-heading"
      className="bg-mist py-12 sm:py-16 border-b border-ivory-300 relative"
    >
      {/* Static connecting gold oil thread continuation from hero */}
      <div
        aria-hidden="true"
        className="w-[2.5px] h-10 bg-turmeric-500 mx-auto -mt-12 sm:-mt-16 mb-6"
      />

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-brass uppercase tracking-wider mb-2">
            {isTe ? "సమస్యను ఎంచుకోండి" : "Guided Care"}
          </p>
          <h2
            id="body-guide-heading"
            className="font-heading font-semibold text-forest-950"
          >
            {isTe ? "ఎక్కడ నొప్పి ఉంది?" : "Where does it hurt?"}
          </h2>
          <p className="text-base text-ink-body mt-2">
            {isTe
              ? "శరీర భాగంపై తాకండి లేదా క్రింది జాబితా నుండి ఎంచుకోండి."
              : "Tap an area on the figure or select from the plain list below."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive SVG Body Figure */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="bg-white rounded-card border border-ivory-300 shadow-card p-6 w-full max-w-[300px] flex justify-center">
              <svg
                viewBox="0 0 200 340"
                className="w-48 h-auto select-none"
                role="img"
                aria-label="Interactive human body diagram to choose pain area"
              >
                {/* Calm line-art figure */}
                <g
                  fill="none"
                  stroke="#8C6A2F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.55"
                >
                  <circle cx="100" cy="42" r="24" />
                  <path d="M88 66 L88 82 L60 96 L48 168" />
                  <path d="M112 66 L112 82 L140 96 L152 168" />
                  <path d="M68 96 L72 192 L66 312" />
                  <path d="M132 96 L128 192 L134 312" />
                  <path d="M72 192 L100 206 L128 192" />
                </g>

                {/* Interactive hotspot dots */}
                {BODY_AREAS.map((area) => {
                  const isActive = area.id === selectedId;
                  return (
                    <g
                      key={area.id}
                      role="button"
                      tabIndex={0}
                      aria-label={isTe ? area.label_te : area.label_en}
                      aria-pressed={isActive}
                      onClick={() => setSelectedId(area.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(area.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Soft gold glow */}
                      <motion.circle
                        cx={area.cx}
                        cy={area.cy}
                        r={isActive ? 22 : 14}
                        fill="#C8921E"
                        initial={false}
                        animate={
                          isActive
                            ? prefersReduced
                              ? { opacity: 0.3, scale: 1 }
                              : { opacity: [0.22, 0.42, 0.22], scale: [1, 1.15, 1] }
                            : { opacity: 0.08, scale: 1 }
                        }
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                        }
                      />
                      <circle
                        cx={area.cx}
                        cy={area.cy}
                        r="11"
                        fill={isActive ? "#C8921E" : "#FFFFFF"}
                        stroke={isActive ? "#173524" : "#8C6A2F"}
                        strokeWidth="2.5"
                      />
                      {area.id === "knee" && (
                        <>
                          <circle
                            cx={118}
                            cy={area.cy}
                            r="9"
                            fill={isActive ? "#C8921E" : "#FFFFFF"}
                            stroke={isActive ? "#173524" : "#8C6A2F"}
                            strokeWidth="2"
                          />
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Plain List + Sliding Therapy Card */}
          <div className="lg:col-span-7 space-y-6">
            {/* Accessible Plain List */}
            <div
              role="tablist"
              aria-label={isTe ? "నొప్పి ప్రాంతాల జాబితా" : "Pain area list"}
              className="grid grid-cols-2 gap-3"
            >
              {BODY_AREAS.map((area) => {
                const active = area.id === selectedId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(area.id)}
                    className={`btn-lift min-h-[52px] px-4 rounded-xl border text-left text-base font-semibold transition-colors ${
                      active
                        ? "bg-forest-950 text-white border-forest-950"
                        : "bg-white text-forest-950 border-ivory-300 hover:border-brass"
                    }`}
                  >
                    {isTe ? area.label_te : area.label_en}
                  </button>
                );
              })}
            </div>

            {/* Sliding Therapy Card (Motion) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArea.id}
                role="tabpanel"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReduced ? 0 : 0.28, ease: "easeOut" }}
                className="bg-white rounded-card border-2 border-turmeric-500/50 shadow-card p-6 space-y-4"
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-brass">
                    {isTe ? activeArea.label_te : activeArea.label_en}
                  </span>
                  <h3 className="text-2xl font-heading font-semibold text-forest-950">
                    {isTe ? activeArea.therapy_te : activeArea.therapy_en}
                  </h3>
                </div>

                <p className="text-base text-ink-body leading-relaxed">
                  {isTe ? activeArea.summary_te : activeArea.summary_en}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Link
                    href="/book"
                    className="btn-lift min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-base"
                  >
                    <Calendar className="w-4 h-4 text-turmeric-400" />
                    <span>{isTe ? "ఈ చికిత్సను బుక్ చేయండి" : "Book this therapy"}</span>
                  </Link>
                  <Link
                    href={`/services/${activeArea.serviceSlug}`}
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-5 rounded-full border border-ivory-300 hover:bg-mist text-forest-950 font-semibold text-base"
                  >
                    <span>{isTe ? "వివరాలు" : "Learn more"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <p className="text-xs text-ink-body pt-2 border-t border-ivory-200">
                  {isTe
                    ? "చికిత్స డాక్టర్ పరీక్ష ఆధారంగా మాత్రమే నిర్ణయించబడుతుంది. ఫలితాలు వ్యక్తిని బట్టి మారుతాయి."
                    : "Therapies are prescribed after individual clinical assessment. Outcomes vary by person."}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
