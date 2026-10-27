import React from "react";
import Link from "next/link";
import { initialBlogPosts } from "@/data/blogData";
import { BookOpen, Clock, User, ArrowRight, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Ayurvedic Health Education Blog | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Educational guides and articles on classical Ayurvedic medicine, Kerala Panchakarma, Dinacharya daily routines, and spine care by Dr. Jamal Khan in Nellore.",
};

export default function BlogListingPage() {
  return (
    <div className="bg-ivory-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-forest-700">
              Ayurvedic Health Education • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50">
              Health Articles & Classical Insights
            </h1>
            <p className="text-base sm:text-lg text-ivory-200 mt-4 leading-relaxed">
              Timeless Ayurvedic wisdom, clinical explanations of Panchakarma, and practical lifestyle rituals written by Dr. Jamal Khan.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initialBlogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl p-8 border border-ivory-300 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-sage-800">
                    <span className="px-3 py-1 rounded-full bg-forest-100 font-semibold text-forest-700">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.read_time}</span>
                    </div>
                    <span>•</span>
                    <span>{formatDate(post.published_at)}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold font-heading text-forest-900 hover:text-forest-600 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {post.title_te && (
                    <p className="text-sm font-heading text-gold-700">
                      {post.title_te}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-forest-700 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-ivory-100 text-forest-800 border border-ivory-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-ivory-200 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-forest-800 font-medium">
                    <User className="w-4 h-4 text-forest-600" />
                    <span>{post.author_name}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-900 group"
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
