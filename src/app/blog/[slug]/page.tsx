import React from "react";
import Link from "next/link";
import Image from "next/image";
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
    <div className="bg-white min-h-screen pb-20">
      {/* Top Breadcrumb */}
      <div className="bg-forest-50/70 border-b border-emerald-100 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
          <span className="text-xs text-emerald-900 font-bold bg-white px-3 py-1 rounded-full border border-emerald-200">
            {post.category}
          </span>
        </div>
      </div>

      {/* Article Header */}
      <header className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-14 sm:py-20 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34D399_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-300 font-semibold">
            <span className="px-3.5 py-1 rounded-full bg-forest-900 border border-emerald-400/40">
              {post.category}
            </span>
            <span>•</span>
            <div className="flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.read_time}</span>
            </div>
            <span>•</span>
            <span>{formatDate(post.published_at)}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            {post.title}
          </h1>

          {post.title_te && (
            <p className="text-lg sm:text-xl font-heading text-emerald-300 font-bold">
              {post.title_te}
            </p>
          )}

          {/* Author Badge */}
          <div className="flex items-center gap-3 pt-3 border-t border-forest-800 text-xs text-emerald-100">
            <div className="relative w-11 h-11 rounded-full border-2 border-turmeric-400 overflow-hidden bg-white shrink-0 shadow-emerald">
              <Image
                src="/images/dr-khaja-mastan.png"
                alt={post.author_name}
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <div className="font-bold text-white">{post.author_name}</div>
              <div className="text-[11px] text-emerald-200">{post.author_title}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border-2 border-emerald-100 shadow-card space-y-8">
          {/* Excerpt callout */}
          <div className="p-5 rounded-2xl bg-forest-50 border-l-4 border-emerald-500 text-sm sm:text-base text-forest-950 italic leading-relaxed font-medium">
            &ldquo;{post.excerpt}&rdquo;
          </div>

          {/* Content */}
          <div className="prose prose-forest max-w-none text-forest-900 leading-relaxed space-y-4 text-sm sm:text-base">
            <div
              className="whitespace-pre-line leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: post.content
                  .replace(/### (.*?)\n/g, '<h3 class="text-xl font-extrabold font-heading text-forest-950 mt-6 mb-2">$1</h3>')
                  .replace(/#### (.*?)\n/g, '<h4 class="text-lg font-bold font-heading text-emerald-900 mt-4 mb-2">$1</h4>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold text-forest-950">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em class="italic text-emerald-800">$1</em>'),
              }}
            />
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-emerald-100">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-950 block mb-2">
              Related Topics:
            </span>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-forest-50 text-forest-950 text-xs font-bold border border-emerald-100"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 leading-relaxed flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Healthcare Educational Notice:</strong> The information contained in this article is formulated for general educational understanding of Ayurvedic science. It does not constitute individualized medical diagnosis or a treatment prescription. Always consult Dr. Khaja Mastan or a registered medical professional for specific health concerns.
            </div>
          </div>

          {/* Bottom CTA to Book */}
          <div className="pt-6 border-t border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold font-heading text-forest-950">
                Seek Personalized Guidance in Nellore
              </h4>
              <p className="text-xs text-forest-700">
                Book an appointment with Dr. Khaja Mastan for pulse assessment and consultation.
              </p>
            </div>
            <Link
              href="/book"
              className="shrink-0 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-emerald transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-emerald-200" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
