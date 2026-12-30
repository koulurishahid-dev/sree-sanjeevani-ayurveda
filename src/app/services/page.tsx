"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Tag, ArrowRight, Search, CheckCircle2, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service } from "@/lib/types";
import { initialServices } from "@/data/servicesData";
import { clinicStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function ServicesPage() {
  const { language, t } = useLanguage();
  const initialActive = initialServices.filter((s) => s.is_active);
  const [services, setServices] = useState<Service[]>(initialActive);
  const [filtered, setFiltered] = useState<Service[]>(initialActive);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getServices();
      const active = data.filter((s) => s.is_active);
      setServices(active);
      setFiltered(active);
      setLoading(false);
    }
    load();
  }, []);

  const categories = ["All", "Panchakarma", "Rejuvenation", "Body Therapy", "Pain Management", "Spine Care", "Clinical Consultation"];

  useEffect(() => {
    let result = services;
    if (selectedCategory !== "All") {
      result = result.filter((s) => s.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title_en.toLowerCase().includes(q) ||
          s.title_te.toLowerCase().includes(q) ||
          s.summary_en.toLowerCase().includes(q) ||
          s.indications.some((ind) => ind.toLowerCase().includes(q))
      );
    }
    setFiltered(result);
  }, [selectedCategory, searchQuery, services]);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner: Deep Forest Green with Crisp White & Emerald */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-16 sm:py-24 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C8921E_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-turmeric-300 bg-emerald-950 px-4 py-1.5 rounded-full inline-block mb-3 border border-brass/50">
              Therapeutic Portfolio • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-heading text-white">
              Ayurvedic Treatments & Panchakarma
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-4 leading-relaxed">
              Explore classical Keraliya Panchakarma therapies, pain relief protocols, and specialized consultations administered under Dr. Khaja Mastan.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar: White & Emerald Theme */}
      <section className="py-4 sm:py-6 bg-ivory/95 border-b border-ivory-300 sticky top-[62px] sm:top-[70px] z-20 backdrop-blur-md shadow-xs">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white shadow-emerald"
                      : "bg-white text-forest-900 border border-emerald-200 hover:bg-forest-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search therapies, symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-full border border-emerald-200 bg-white text-forest-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid: Crisp White Cards with Emerald Details */}
      <section className="py-16 bg-white">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20 text-forest-700 font-bold">Loading therapies...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 bg-forest-50 rounded-card border border-emerald-200 p-8">
              <p className="text-base text-forest-950 font-bold">
                No treatments match your search criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-6 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-emerald"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((service) => {
                const title = language === "te" && service.title_te ? service.title_te : service.title_en;
                const summary = language === "te" && service.summary_te ? service.summary_te : service.summary_en;

                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-card overflow-hidden border border-emerald-100 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image */}
                      <div className="relative h-52 w-full overflow-hidden bg-forest-950">
                        {service.image_url ? (
                          <Image
                            src={service.image_url}
                            alt={service.title_en}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white font-bold">
                            Ayurvedic Therapy
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-3.5 py-1 rounded-full bg-forest-900/90 text-white text-xs font-bold backdrop-blur-md border border-brass/50">
                          {service.category}
                        </span>
                      </div>

                      {/* Header and Summary */}
                      <div className="p-6 space-y-3">
                        <h3 className="text-xl font-bold font-heading text-forest-950">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
                          {summary}
                        </p>

                        {/* Indications preview */}
                        {service.indications && service.indications.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[11px] font-bold text-forest-950 uppercase tracking-wider block mb-1.5">
                              Clinical Indications:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {service.indications.slice(0, 3).map((ind, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-semibold"
                                >
                                  {ind}
                                </span>
                              ))}
                              {service.indications.length > 3 && (
                                <span className="text-[11px] px-1.5 py-0.5 text-emerald-800 font-bold">
                                  +{service.indications.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Metadata & Actions */}
                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-emerald-100 flex items-center justify-between text-xs text-forest-900 mb-4">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                          <Clock className="w-4 h-4 text-emerald-600" />
                          <span>~{service.duration_mins} min</span>
                        </div>
                        <div className="font-semibold text-forest-800">
                          Starting from{" "}
                          <span className="font-semibold text-emerald-700 text-sm">
                            {formatCurrency(service.price_starting)}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-forest-50 hover:bg-forest-100 text-forest-950 text-xs font-bold border border-emerald-200 transition-colors"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/book?service=${service.id}`}
                          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold transition-all shadow-emerald"
                        >
                          Book Therapy
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
