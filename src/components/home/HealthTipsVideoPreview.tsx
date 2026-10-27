"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, BookOpen, Clock, ArrowRight, Video as VideoIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPost, VideoResource } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export default function HealthTipsVideoPreview() {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [videos, setVideos] = useState<VideoResource[]>([]);

  useEffect(() => {
    async function load() {
      const [blogData, videoData] = await Promise.all([
        clinicStore.getBlogPosts(),
        clinicStore.getVideos(),
      ]);
      setPosts(blogData.slice(0, 2));
      setVideos(videoData.slice(0, 2));
    }
    load();
  }, []);

  return (
    <section className="py-20 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full inline-block mb-3">
            Health Education & Videos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-forest-900">
            Ayurvedic Guidance & Health Tips
          </h2>
          <p className="text-sm sm:text-base text-forest-700 mt-2">
            Verified classical wisdom, lifestyle principles, and therapeutic demonstrations from Dr. Jamal Khan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Column: Educational Articles */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
              <h3 className="text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-forest-600" />
                <span>Featured Articles</span>
              </h3>
              <Link
                href="/blog"
                className="text-xs font-semibold text-forest-700 hover:text-forest-900 flex items-center gap-1"
              >
                <span>All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {posts.map((post) => {
                const title = language === "te" && post.title_te ? post.title_te : post.title;
                const excerpt = language === "te" && post.excerpt_te ? post.excerpt_te : post.excerpt;

                return (
                  <article
                    key={post.id}
                    className="p-6 bg-white rounded-2xl border border-ivory-300 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs text-sage-800 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-sage-100 font-semibold text-forest-700">
                          {post.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.read_time}</span>
                        </div>
                        <span>•</span>
                        <span>{formatDate(post.published_at)}</span>
                      </div>
                      <h4 className="text-lg font-bold font-heading text-forest-900 group-hover:text-forest-600 transition-colors leading-snug">
                        <Link href={`/blog/${post.slug}`}>{title}</Link>
                      </h4>
                      <p className="text-xs sm:text-sm text-forest-700 mt-2 line-clamp-2">
                        {excerpt}
                      </p>
                    </div>

                    <div className="pt-4 mt-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-forest-700 group-hover:text-forest-900"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column: Educational Videos */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
              <h3 className="text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
                <VideoIcon className="w-5 h-5 text-forest-600" />
                <span>Featured Video Tips</span>
              </h3>
              <Link
                href="/videos"
                className="text-xs font-semibold text-forest-700 hover:text-forest-900 flex items-center gap-1"
              >
                <span>All Videos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {videos.map((vid) => {
                const title = language === "te" && vid.title_te ? vid.title_te : vid.title;

                return (
                  <div
                    key={vid.id}
                    className="p-4 bg-white rounded-2xl border border-ivory-300 shadow-sm overflow-hidden"
                  >
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-forest-900 mb-3">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${vid.youtube_id}`}
                        title={vid.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="px-1">
                      <span className="text-[11px] font-semibold text-forest-600 uppercase tracking-wider">
                        {vid.category}
                      </span>
                      <h4 className="text-sm font-bold font-heading text-forest-900 mt-0.5">
                        {title}
                      </h4>
                      <p className="text-xs text-forest-700 mt-1 line-clamp-2">
                        {vid.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
