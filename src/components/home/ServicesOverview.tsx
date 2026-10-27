"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Tag, ArrowRight, Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function ServicesOverview() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getServices();
      setServices(data.filter((s) => s.is_active));
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block shadow-xs">
              {t.servicesSection.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-forest-900 mt-2">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm sm:text-base text-forest-800 mt-2 max-w-2xl">
              Authentic therapies performed in strict adherence to classical texts and Kerala tradition under Dr. Jamal Khan.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-forest-900 hover:text-emerald-700 font-bold text-sm bg-white px-4 py-2.5 rounded-full border border-ivory-300 shadow-xs hover:shadow-sm transition-all self-start md:self-auto"
          >
            <span>{t.servicesSection.viewAll}</span>
            <ArrowRight className="w-4 h-4 text-emerald-600" />
          </Link>
        </div>

        {/* Services Grid: Equal Heights, Accessible Contrast, Subtle Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.slice(0, 6).map((service) => {
            const title = language === "te" && service.title_te ? service.title_te : service.title_en;
            const summary = language === "te" && service.summary_te ? service.summary_te : service.summary_en;

            return (
              <div
                key={service.id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300 h-full"
              >
                {/* Image & Category Tag */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-forest-950">
                  {service.image_url ? (
                    <Image
                      src={service.image_url}
                      alt={`${service.title_en} therapy at Sree Sanjeevani Ayurvedha Vaidyalayam Nellore`}
                      fill
                      className="object-cover group-hover:scale-104 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-forest-900 text-white font-bold">
                      Ayurvedic Therapy
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-forest-900/90 text-mint-300 text-xs font-bold backdrop-blur-md border border-emerald-500/30">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Content Area with Flex Expansion */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-forest-900 group-hover:text-emerald-700 transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-800 mt-2 line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  {/* Therapy Details & Action Buttons */}
                  <div className="pt-4 border-t border-ivory-200">
                    <div className="flex items-center justify-between text-xs text-forest-900 mb-3.5">
                      <div className="flex items-center gap-1.5 font-bold text-forest-800">
                        <Clock className="w-4 h-4 text-emerald-600" />
                        <span>~{service.duration_mins} Minutes</span>
                      </div>
                      <div className="font-semibold text-forest-700">
                        From <span className="font-extrabold text-forest-900 text-sm">{formatCurrency(service.price_starting)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-forest-900 text-xs font-bold border border-ivory-300 transition-colors text-center"
                      >
                        Learn More
                      </Link>
                      <Link
                        href={`/book?service=${service.id}`}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-emerald text-center"
                      >
                        Book Consultation
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Responsible Healthcare Disclaimer */}
        <div className="mt-10 p-4 rounded-2xl bg-white border border-ivory-300 text-xs text-forest-800 flex items-start gap-3 shadow-xs">
          <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Clinical Safety Notice:</strong> Traditional Ayurvedic therapies are supportive constitutional procedures. They do not claim guaranteed cures and are not replacements for acute emergency medical or surgical intervention.
          </p>
        </div>
      </div>
    </section>
  );
}
