"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Tag, ArrowRight, Search, CheckCircle2, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function ServicesPage() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [filtered, setFiltered] = useState<Service[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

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
    <div className="bg-ivory-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-forest-700">
              Therapeutic Portfolio • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50">
              Ayurvedic Treatments & Panchakarma
            </h1>
            <p className="text-base sm:text-lg text-ivory-200 mt-4 leading-relaxed">
              Explore classical Kerala Panchakarma therapies, pain relief protocols, and specialized consultations administered under Dr. Jamal Khan.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-8 bg-ivory-100 border-b border-ivory-300 sticky top-20 z-20 backdrop-blur-md bg-ivory-100/90 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? "bg-forest-600 text-ivory-50 shadow-sm"
                      : "bg-white text-forest-800 border border-ivory-300 hover:bg-ivory-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-forest-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search therapies, symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-ivory-300 bg-white text-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20 text-forest-700">Loading therapies...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-ivory-300 p-8">
              <p className="text-base text-forest-800 font-semibold">
                No treatments match your search criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-5 py-2 rounded-full bg-forest-600 text-white text-xs font-bold"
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
                    className="bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image */}
                      <div className="relative h-48 w-full overflow-hidden bg-forest-900">
                        {service.image_url ? (
                          <Image
                            src={service.image_url}
                            alt={service.title_en}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gold-400 font-bold">
                            Ayurvedic Therapy
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-forest-900/90 text-gold-300 text-xs font-semibold backdrop-blur-sm border border-forest-700">
                          {service.category}
                        </span>
                      </div>

                      {/* Header and Summary */}
                      <div className="p-6 space-y-3">
                        <h3 className="text-xl font-bold font-heading text-forest-900">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                          {summary}
                        </p>

                        {/* Indications preview */}
                        {service.indications && service.indications.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[11px] font-bold text-forest-900 uppercase tracking-wider block mb-1.5">
                              Clinical Indications:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {service.indications.slice(0, 3).map((ind, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] px-2 py-0.5 rounded-md bg-sage-50 text-forest-800 border border-sage-200"
                                >
                                  {ind}
                                </span>
                              ))}
                              {service.indications.length > 3 && (
                                <span className="text-[11px] px-1.5 py-0.5 text-sage-800 font-medium">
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
                      <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs text-forest-800 mb-4">
                        <div className="flex items-center gap-1.5 font-medium">
                          <Clock className="w-4 h-4 text-forest-600" />
                          <span>~{service.duration_mins} min</span>
                        </div>
                        <div className="font-semibold text-forest-900">
                          Starting from{" "}
                          <span className="font-bold text-forest-700">
                            {formatCurrency(service.price_starting)}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-forest-800 text-xs font-semibold transition-colors"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/book?service=${service.id}`}
                          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-forest-600 hover:bg-forest-700 text-ivory-50 text-xs font-semibold transition-colors shadow-sm"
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
