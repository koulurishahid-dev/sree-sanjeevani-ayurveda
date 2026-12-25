"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Video as VideoIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPost, VideoResource } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function HealthTipsVideoPreview() {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [videos, setVideos] = useState<VideoResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [blogData, videoData] = await Promise.all([
        clinicStore.getBlogPosts(),
        clinicStore.getVideos(),
      ]);
      setPosts(blogData.filter((p) => p.is_published).slice(0, 2));
      setVideos(videoData.slice(0, 2));
      setLoading(false);
    }
    load();
  }, []);

  if (!loading && posts.length === 0 && videos.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-20 bg-ivory border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block mb-3">
              Health Education &amp; Videos
            </span>
            <h2 className="font-heading font-semibold text-ink-heading">
              Ayurvedic Guidance &amp; Health Tips
            </h2>
            <p className="text-base text-ink-body mt-2">
              Classical lifestyle principles and therapeutic demonstrations from Dr. Khaja Mastan.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Left Column: Educational Articles */}
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
              <h3 className="text-xl font-heading font-semibold text-ink-heading flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-forest-900" />
                <span>Featured Articles</span>
              </h3>
              <Link
                href="/blog"
                className="text-sm font-semibold text-forest-900 hover:text-terracotta-500 flex items-center gap-1"
              >
                <span>All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-40 rounded-card bg-ivory-200 animate-pulse border border-ivory-300"
                  />
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="p-8 rounded-card bg-white border border-ivory-300 text-center text-sm text-ink-body">
                Articles coming soon.
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => {
                  const title =
                    language === "te" && post.title_te ? post.title_te : post.title;
                  const excerpt =
                    language === "te" && post.excerpt_te ? post.excerpt_te : post.excerpt;

                  return (
                    <article
                      key={post.id}
                      lang={language === "te" ? "te" : "en"}
                      className="p-6 bg-white rounded-card border border-ivory-300 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group"
                    >
                      <div className="flex flex-wrap items-center gap-3 text-sm text-ink-body mb-2">
                        <span className="px-3 py-0.5 rounded-full bg-ivory-100 border border-ivory-300 font-semibold text-forest-900">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-turmeric-600" />
                          {post.read_time}
                        </span>
                        <span>·</span>
                        <span>{formatDate(post.published_at)}</span>
                      </div>
                      <h4 className="text-xl font-heading font-semibold text-ink-heading group-hover:text-forest-900 transition-colors leading-snug">
                        <Link href={`/blog/${post.slug}`}>{title}</Link>
                      </h4>
                      <p className="text-sm sm:text-base text-ink-body mt-2 line-clamp-2 leading-relaxed">
                        {excerpt}
                      </p>
                      <div className="pt-3 mt-3 border-t border-ivory-200">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-terracotta-500"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Educational Videos */}
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
              <h3 className="text-xl font-heading font-semibold text-ink-heading flex items-center gap-2">
                <VideoIcon className="w-5 h-5 text-forest-900" />
                <span>Featured Video Tips</span>
              </h3>
              <Link
                href="/videos"
                className="text-sm font-semibold text-forest-900 hover:text-terracotta-500 flex items-center gap-1"
              >
                <span>All Videos</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-56 rounded-card bg-ivory-200 animate-pulse border border-ivory-300"
                  />
                ))}
              </div>
            ) : videos.length === 0 ? (
              <div className="p-8 rounded-card bg-white border border-ivory-300 text-center text-sm text-ink-body">
                Videos coming soon.
              </div>
            ) : (
              <div className="space-y-4">
                {videos.map((vid) => {
                  const title =
                    language === "te" && vid.title_te ? vid.title_te : vid.title;

                  return (
                    <div
                      key={vid.id}
                      lang={language === "te" ? "te" : "en"}
                      className="p-4 bg-white rounded-card border border-ivory-300 shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden"
                    >
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-forest-950 mb-3">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${vid.youtube_id}`}
                          title={vid.title}
                          loading="lazy"
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="px-1">
                        <span className="text-xs font-semibold text-forest-900 bg-ivory-100 px-2.5 py-0.5 rounded-full border border-ivory-300">
                          {vid.category}
                        </span>
                        <h4 className="text-lg font-heading font-semibold text-ink-heading mt-2">
                          {title}
                        </h4>
                        <p className="text-sm text-ink-body mt-1 line-clamp-2">
                          {vid.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
