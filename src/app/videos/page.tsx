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
    <div className="bg-ivory-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-forest-700">
              Visual Health Library • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50">
              Videos & Ayurvedic Health Tips
            </h1>
            <p className="text-base sm:text-lg text-ivory-200 mt-4 leading-relaxed">
              Educational visual guides, therapeutic demonstrations, and lifestyle advice from Dr. Jamal Khan.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-6 bg-ivory-100 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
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
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-16 text-forest-700">Loading videos...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((video) => {
                const title = language === "te" && video.title_te ? video.title_te : video.title;

                return (
                  <div
                    key={video.id}
                    className="bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card flex flex-col justify-between"
                  >
                    <div>
                      {/* Responsive iframe */}
                      <div className="relative aspect-video w-full bg-forest-950">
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
                          <span className="text-xs font-semibold text-forest-700 bg-sage-100 px-3 py-0.5 rounded-full">
                            {video.category}
                          </span>
                          {video.is_featured && (
                            <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              <span>Featured</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold font-heading text-forest-900 leading-snug">
                          {title}
                        </h3>

                        <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                          {video.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-ivory-200 text-xs text-sage-800 flex items-center gap-2">
                        <VideoIcon className="w-4 h-4 text-forest-600" />
                        <span>Sree Sanjeevani Ayurvedic Clinical Guidance Series</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Educational Disclaimer */}
          <div className="mt-12 p-5 rounded-2xl bg-sage-50 border border-sage-200 text-xs text-sage-900 flex items-start gap-3 max-w-3xl mx-auto">
            <Info className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
            <div>
              <strong>Educational Disclaimer:</strong> Video resources and demonstrations are shared purely for patient education and wellness understanding. They are not intended as medical prescriptions. Please consult Dr. Jamal Khan in person for clinical evaluation before undertaking home herbal regimens.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
