import React from "react";
import Link from "next/link";
import { initialBlogPosts } from "@/data/blogData";
import { BookOpen, Clock, User, ArrowRight, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Ayurvedic Health Education Blog | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Educational guides and articles on classical Ayurvedic medicine, Kerala Panchakarma, Dinacharya daily routines, and spine care by Dr. Khaja Mastan in Nellore.",
};

export default function BlogListingPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-16 sm:py-24 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34D399_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950 px-4 py-1.5 rounded-full inline-block mb-3 border border-emerald-400/40">
              Ayurvedic Health Education • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Health Articles & Classical Insights
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-4 leading-relaxed">
              Timeless Ayurvedic wisdom, clinical explanations of Panchakarma, and practical lifestyle rituals written by Dr. Khaja Mastan.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid: Clean White Cards with Emerald Details */}
      <section className="py-16 bg-forest-50/30">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initialBlogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl p-8 border-2 border-emerald-100 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-emerald-800">
                    <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-extrabold text-emerald-800">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{post.read_time}</span>
                    </div>
                    <span>•</span>
                    <span className="font-medium">{formatDate(post.published_at)}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold font-heading text-forest-950 hover:text-emerald-700 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {post.title_te && (
                    <p className="text-sm font-heading text-emerald-700 font-semibold">
                      {post.title_te}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-forest-800 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-0.5 rounded-lg bg-forest-50 text-forest-900 border border-emerald-100 font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-emerald-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-forest-900 font-bold">
                    <User className="w-4 h-4 text-emerald-600" />
                    <span>{post.author_name}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:text-emerald-900 group"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
