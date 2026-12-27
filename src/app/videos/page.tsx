"use client";

import React, { useState, useEffect } from "react";
import { VideoResource } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { Video as VideoIcon, Play, Info, Sparkles, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function VideosPage() {
  const { language } = useLanguage();
  const [videos, setVideos] = useState<VideoResource[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getVideos();
      setVideos(data);
      setLoading(false);
    }
    load();
  }, []);

  const categories = ["All", "Panchakarma Overview", "Therapy Insight", "Spine & Joint Health", "Diet & Kitchen Herbs"];

  const filtered = selectedCategory === "All"
    ? videos
    : videos.filter((v) => v.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-16 sm:py-24 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C8921E_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-turmeric-300 bg-emerald-950 px-4 py-1.5 rounded-full inline-block mb-3 border border-brass/50">
              Visual Health Library • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-heading text-white">
              Videos & Ayurvedic Health Tips
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-4 leading-relaxed">
              Educational visual guides, therapeutic demonstrations, and lifestyle advice from Dr. K. Khaja Mastan.
            </p>
            <div className="mt-6">
              <a
                href="https://www.youtube.com/@khajamastan966"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-semibold text-sm shadow-turmeric"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Visit Official YouTube Channel (@khajamastan966)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-6 bg-forest-50/60 border-b border-emerald-100">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-emerald"
                    : "bg-white text-forest-950 border border-emerald-200 hover:bg-forest-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-16 text-forest-700 font-bold">Loading videos...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((video) => {
                const title = language === "te" && video.title_te ? video.title_te : video.title;

                return (
                  <div
                    key={video.id}
                    className="bg-white rounded-card overflow-hidden border border-ivory-300 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Responsive iframe */}
                      <div className="relative aspect-video w-full bg-forest-950 border-b border-emerald-100">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.youtube_id}`}
                          title={video.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                            {video.category}
                          </span>
                          {video.is_featured && (
                            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Featured</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold font-heading text-forest-950 leading-snug">
                          {title}
                        </h3>

                        <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
                          {video.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-emerald-100 text-xs text-emerald-800 font-semibold flex items-center gap-2">
                        <VideoIcon className="w-4 h-4 text-emerald-600" />
                        <span>Sree Sanjeevani Ayurvedic Clinical Guidance Series</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Educational Disclaimer */}
          <div className="mt-12 p-5 rounded-2xl bg-forest-50 border border-emerald-200 text-xs text-forest-900 flex items-start gap-3 max-w-3xl mx-auto shadow-xs">
            <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Educational Disclaimer:</strong> Video resources and demonstrations are shared purely for patient education and wellness understanding. They are not intended as medical prescriptions. Please consult Dr. Khaja Mastan in person for clinical evaluation before undertaking home herbal regimens.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
