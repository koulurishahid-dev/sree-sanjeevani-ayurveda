import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialBlogPosts } from "@/data/blogData";
import { Clock, User, ArrowLeft, Calendar, ShieldCheck, Share2, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return initialBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const post = initialBlogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | Sree Sanjeevani Ayurvedha Vaidyalayam`,
    description: post.excerpt,
  };
}

export default function BlogPostDetailPage({ params }: Props) {
  const post = initialBlogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-ivory-50 min-h-screen pb-20">
      {/* Top Breadcrumb */}
      <div className="bg-ivory-100 border-b border-ivory-300 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-forest-700 hover:text-forest-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
          <span className="text-xs text-sage-800 font-semibold">{post.category}</span>
        </div>
      </div>

      {/* Article Header */}
      <header className="bg-forest-900 text-ivory-50 py-12 sm:py-16 border-b border-forest-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gold-300">
            <span className="px-3 py-1 rounded-full bg-forest-800 border border-forest-700 font-semibold">
              {post.category}
            </span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.read_time}</span>
            </div>
            <span>•</span>
            <span>{formatDate(post.published_at)}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ivory-50 leading-tight">
            {post.title}
          </h1>

          {post.title_te && (
            <p className="text-lg sm:text-xl font-heading text-gold-300">
              {post.title_te}
            </p>
          )}

          {/* Author Badge */}
          <div className="flex items-center gap-3 pt-3 border-t border-forest-800 text-xs text-sage-200">
            <div className="w-10 h-10 rounded-full bg-forest-700 border border-gold-400 flex items-center justify-center font-bold text-gold-300">
              JK
            </div>
            <div>
              <div className="font-bold text-ivory-50">{post.author_name}</div>
              <div className="text-[11px] text-sage-300">{post.author_title}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-ivory-300 shadow-card space-y-8">
          {/* Excerpt callout */}
          <div className="p-5 rounded-2xl bg-ivory-50 border-l-4 border-gold-500 text-sm sm:text-base text-forest-800 italic leading-relaxed">
            &ldquo;{post.excerpt}&rdquo;
          </div>

          {/* Markdown-style content */}
          <div className="prose prose-forest max-w-none text-forest-900 leading-relaxed space-y-4 text-sm sm:text-base">
            <div
              className="whitespace-pre-line leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: post.content
                  .replace(/### (.*?)\n/g, '<h3 class="text-xl font-bold font-heading text-forest-900 mt-6 mb-2">$1</h3>')
                  .replace(/#### (.*?)\n/g, '<h4 class="text-lg font-bold font-heading text-forest-800 mt-4 mb-2">$1</h4>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-forest-950">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em class="italic text-forest-700">$1</em>'),
              }}
            />
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-ivory-200">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-900 block mb-2">
              Related Topics:
            </span>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-ivory-100 text-forest-800 text-xs font-medium border border-ivory-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Healthcare Educational Notice:</strong> The information contained in this article is formulated for general educational understanding of Ayurvedic science. It does not constitute individualized medical diagnosis or a treatment prescription. Always consult Dr. Jamal Khan or a registered medical professional for specific health concerns.
            </div>
          </div>

          {/* Bottom CTA to Book */}
          <div className="pt-6 border-t border-ivory-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold font-heading text-forest-900">
                Seek Personalized Guidance in Nellore
              </h4>
              <p className="text-xs text-forest-700">
                Book an appointment with Dr. Jamal Khan for pulse assessment and consultation.
              </p>
            </div>
            <Link
              href="/book"
              className="shrink-0 px-6 py-3 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-xs shadow-md transition-colors flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
