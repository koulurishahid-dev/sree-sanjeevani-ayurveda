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
    <section className="py-20 bg-ivory-50 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full">
              {t.servicesSection.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-forest-900 mt-3">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 mt-2 max-w-2xl">
              {t.servicesSection.subtitle}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-forest-700 hover:text-forest-900 font-semibold text-sm group"
          >
            <span>{t.servicesSection.viewAll}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service) => {
            const title = language === "te" && service.title_te ? service.title_te : service.title_en;
            const summary = language === "te" && service.summary_te ? service.summary_te : service.summary_en;

            return (
              <div
                key={service.id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                {/* Image & Category Tag */}
                <div className="relative h-48 w-full overflow-hidden bg-forest-900">
                  {service.image_url ? (
                    <Image
                      src={service.image_url}
                      alt={service.title_en}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-forest-800 text-gold-400 font-bold">
                      Ayurvedic Therapy
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-forest-900/90 text-gold-300 text-xs font-semibold backdrop-blur-sm border border-forest-700">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold font-heading text-forest-900 group-hover:text-forest-600 transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 mt-2 line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  {/* Therapy Details & Price */}
                  <div className="pt-4 border-t border-ivory-200">
                    <div className="flex items-center justify-between text-xs text-forest-800 mb-3">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-4 h-4 text-forest-600" />
                        <span>~{service.duration_mins} Minutes</span>
                      </div>
                      <div className="font-semibold text-forest-900">
                        {t.servicesSection.startingFrom}{" "}
                        <span className="text-sm font-bold text-forest-700">
                          {formatCurrency(service.price_starting)}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-center py-2 px-3 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-forest-800 text-xs font-semibold transition-colors"
                      >
                        {t.servicesSection.learnMore}
                      </Link>
                      <Link
                        href={`/book?service=${service.id}`}
                        className="inline-flex items-center justify-center py-2 px-3 rounded-xl bg-forest-600 hover:bg-forest-700 text-ivory-50 text-xs font-semibold transition-colors shadow-sm"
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
