import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { initialServices } from "@/data/servicesData";
import {
  Clock,
  Tag,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  ShieldCheck,
  ArrowLeft,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { formatCurrency, buildWhatsAppLink } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return initialServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const service = initialServices.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title_en} | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore`,
    description: service.summary_en,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = initialServices.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const whatsappInquiry = buildWhatsAppLink(
    "919440285678",
    `Namaste Dr. Jamal Khan, I am interested in knowing more about ${service.title_en} at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore.`
  );

  return (
    <div className="bg-ivory-50 min-h-screen pb-20">
      {/* Breadcrumb & Navigation */}
      <div className="bg-ivory-100 border-b border-ivory-300 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-forest-700 hover:text-forest-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Treatments</span>
          </Link>
          <span className="text-xs text-sage-800 font-semibold">{service.category}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-forest-900 text-ivory-50 py-12 sm:py-16 border-b border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3 py-1 rounded-full border border-forest-700 inline-block">
                Classical Therapy • Nellore
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ivory-50">
                {service.title_en}
              </h1>
              {service.title_te && (
                <div className="text-xl font-heading text-gold-300">
                  {service.title_te}
                </div>
              )}
              <p className="text-base sm:text-lg text-ivory-200 leading-relaxed max-w-3xl">
                {service.summary_en}
              </p>

              {/* Meta stats */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-sage-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold-400" />
                  <span>Duration: ~{service.duration_mins} Minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gold-400" />
                  <span>Starting From: {formatCurrency(service.price_starting)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>Supervised by Dr. Jamal Khan</span>
                </div>
              </div>
            </div>

            {/* Quick Action Card */}
            <div className="lg:col-span-4">
              <div className="bg-forest-800/90 rounded-3xl p-6 border border-forest-600 shadow-xl space-y-4">
                <div className="text-xs text-gold-300 font-bold uppercase tracking-wider">
                  Reserve This Procedure
                </div>
                <div className="text-sm text-ivory-100">
                  Book an in-person consultation at our Nellore clinic for constitutional evaluation.
                </div>
                <div className="space-y-2 pt-2">
                  <Link
                    href={`/book?service=${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-forest-950" />
                    <span>Book Appointment</span>
                  </Link>
                  <a
                    href={whatsappInquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs transition-colors"
                  >
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Description & Indications */}
            <div className="lg:col-span-8 space-y-10">
              {/* Image banner */}
              {service.image_url && (
                <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md border border-ivory-300">
                  <Image
                    src={service.image_url}
                    alt={service.title_en}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* In-depth Description */}
              <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-sm space-y-4">
                <h2 className="text-2xl font-bold font-heading text-forest-900">
                  Therapeutic Overview & Classical Procedure
                </h2>
                <p className="text-sm sm:text-base text-forest-800 leading-relaxed">
                  {service.description_en}
                </p>
                {service.description_te && (
                  <p className="text-sm text-forest-700 leading-relaxed pt-2 border-t border-ivory-200">
                    {service.description_te}
                  </p>
                )}
              </div>

              {/* Indications */}
              <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-sm space-y-4">
                <h3 className="text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
                  <HeartPulse className="w-5 h-5 text-forest-600" />
                  <span>Clinical Indications</span>
                </h3>
                <p className="text-xs text-forest-600">
                  Common conditions that may benefit from this therapy following medical evaluation:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.indications.map((ind, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-2xl bg-ivory-50 border border-ivory-200 text-xs sm:text-sm text-forest-900 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Classical Protocol Stages */}
              <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-sm space-y-5">
                <h3 className="text-xl font-bold font-heading text-forest-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-forest-600" />
                  <span>The Three Classical Stages</span>
                </h3>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                    <div className="font-bold text-sm text-forest-900">1. Purvakarma (Preparation)</div>
                    <p className="text-xs text-forest-700 mt-1 leading-relaxed">
                      Preliminary pulse check, selection of specific medicated oils (Tailams) matching doshic imbalance, and local warming.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                    <div className="font-bold text-sm text-forest-900">2. Pradhanakarma (Therapy Execution)</div>
                    <p className="text-xs text-forest-700 mt-1 leading-relaxed">
                      Continuous, rhythmic therapeutic application under strict adherence to classical speed, posture, and temperature.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                    <div className="font-bold text-sm text-forest-900">3. Paschatkarma (Post-Therapy Regimen)</div>
                    <p className="text-xs text-forest-700 mt-1 leading-relaxed">
                      Medicated water rinse, rest period, and personalized dietary advice (Pathya Ahara) to preserve therapeutic potency.
                    </p>
                  </div>
                </div>
              </div>

              {/* Safety notice */}
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Medical Disclaimer:</strong> Individual results vary according to age, chronicity, and constitution (*Prakriti*). Not suitable during acute fever, infectious states, or without personal clinical pulse evaluation by Dr. Jamal Khan.
                </div>
              </div>
            </div>

            {/* Right Column Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Clinic info card */}
              <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-sm space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-forest-900">
                  Clinic Consultation
                </h4>
                <div className="text-xs text-forest-800 space-y-2">
                  <div>
                    <strong>Physician:</strong> Dr. Jamal Khan (B.A.M.S.)
                  </div>
                  <div>
                    <strong>Location:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP
                  </div>
                  <div>
                    <strong>Timings:</strong> 9:00 AM – 1:00 PM & 5:00 PM – 8:30 PM
                  </div>
                  <div>
                    <strong>Consultation Note:</strong> Prior booking recommended.
                  </div>
                </div>

                <Link
                  href={`/book?service=${service.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-xs shadow-md transition-colors"
                >
                  <Calendar className="w-4 h-4 text-gold-400" />
                  <span>Book This Therapy</span>
                </Link>
              </div>

              {/* Other therapies list */}
              <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                  Other Classical Therapies
                </h4>
                <div className="divide-y divide-ivory-200">
                  {initialServices
                    .filter((s) => s.id !== service.id)
                    .slice(0, 5)
                    .map((other) => (
                      <Link
                        key={other.id}
                        href={`/services/${other.slug}`}
                        className="py-2.5 block text-xs font-semibold text-forest-800 hover:text-forest-600 transition-colors"
                      >
                        {other.title_en}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
