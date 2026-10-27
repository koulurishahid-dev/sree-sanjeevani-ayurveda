"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Tag, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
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
    <section className="py-20 bg-forest-50/50 border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block">
              {t.servicesSection.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-forest-950 mt-3">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm sm:text-base text-forest-800 mt-2 max-w-2xl">
              {t.servicesSection.subtitle}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-bold text-sm group bg-white px-4 py-2 rounded-full border border-emerald-200 shadow-xs hover:shadow-sm"
          >
            <span>{t.servicesSection.viewAll}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Services Grid: Crisp White Cards with Emerald Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service) => {
            const title = language === "te" && service.title_te ? service.title_te : service.title_en;
            const summary = language === "te" && service.summary_te ? service.summary_te : service.summary_en;

            return (
              <div
                key={service.id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-emerald-100 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300"
              >
                {/* Image & Category Tag */}
                <div className="relative h-52 w-full overflow-hidden bg-forest-950">
                  {service.image_url ? (
                    <Image
                      src={service.image_url}
                      alt={service.title_en}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-forest-900 text-white font-bold">
                      Ayurvedic Therapy
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3.5 py-1 rounded-full bg-forest-900/90 text-white text-xs font-bold backdrop-blur-md border border-emerald-400/40 shadow-sm">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold font-heading text-forest-950 group-hover:text-emerald-700 transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-800 mt-2 line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  {/* Therapy Details & Price */}
                  <div className="pt-4 border-t border-emerald-100">
                    <div className="flex items-center justify-between text-xs text-forest-900 mb-3">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                        <Clock className="w-4 h-4 text-emerald-600" />
                        <span>~{service.duration_mins} Minutes</span>
                      </div>
                      <div className="font-semibold text-forest-800">
                        {t.servicesSection.startingFrom}{" "}
                        <span className="text-base font-extrabold text-emerald-700">
                          {formatCurrency(service.price_starting)}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-forest-50 hover:bg-forest-100 text-forest-900 text-xs font-bold border border-emerald-200 transition-colors"
                      >
                        {t.servicesSection.learnMore}
                      </Link>
                      <Link
                        href={`/book?service=${service.id}`}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-emerald"
                      >
                        {t.servicesSection.bookThis}
                      </Link>
                    </div>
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
