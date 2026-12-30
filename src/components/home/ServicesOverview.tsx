"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Leaf,
  Droplets,
  Flame,
  Sparkles,
  Activity,
  Stethoscope,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service } from "@/lib/types";
import { initialServices } from "@/data/servicesData";
import { clinicStore } from "@/lib/store";
import { BLUR_DATA_URL } from "@/lib/imagePlaceholder";
import Reveal from "@/components/ui/Reveal";

const categoryIcons: Record<string, React.ElementType> = {
  Panchakarma: Leaf,
  Rejuvenation: Droplets,
  "Body Therapy": Flame,
  "Pain Management": Sparkles,
  "Spine Care": Activity,
  "Clinical Consultation": Stethoscope,
};

const coreSpecialties = [
  {
    icon: Leaf,
    title: "Keraliya Panchakarma & Detox",
    description: "Traditional Keraliya Panchakarma therapies, general body massage, and relaxation massage.",
  },
  {
    icon: Activity,
    title: "Orthopedic & Spine Care",
    description: "Supportive Ayurvedic care for neck stiffness, back discomfort, and joint mobility.",
  },
  {
    icon: Stethoscope,
    title: "Classical Wellness Consultations",
    description: "Individualized Nadi Pariksha, dosha assessment, and traditional lifestyle guidance.",
  },
  {
    icon: Sparkles,
    title: "Rejuvenation & Pediatric Wellness",
    description: "Traditional Rasayana care, relaxation therapies, and seasonal Swarnamrutha Prashana.",
  },
];

export default function ServicesOverview() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<Service[]>(() =>
    initialServices.filter((s) => s.is_active)
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getServices();
      setServices(data.filter((s) => s.is_active));
      setLoading(false);
    }
    load();
  }, []);

  if (!loading && services.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-20 bg-ivory border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-sm font-semibold text-forest-900 bg-white border border-ivory-300 px-3.5 py-1 rounded-full inline-block">
                {t.servicesSection.badge}
              </span>
              <h2 className="font-heading font-semibold text-ink-heading mt-3">
                {t.servicesSection.title}
              </h2>
              <p className="text-base text-ink-body mt-2 max-w-2xl">
                {t.servicesSection.subtitle}
              </p>
            </div>

            <Link
              href="/services"
              className="btn-lift inline-flex items-center gap-2 text-forest-900 font-semibold text-sm bg-white px-5 py-2.5 rounded-full border border-ivory-300 shadow-card self-start md:self-auto"
            >
              <span>{t.servicesSection.viewAll}</span>
              <ArrowRight className="w-4 h-4 text-turmeric-600" />
            </Link>
          </div>
        </Reveal>

        {/* Core Treatments & Specialties */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {coreSpecialties.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-card border border-ivory-300 shadow-xs p-5 space-y-2 hover:border-turmeric-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-forest-900" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-heading font-semibold text-ink-heading">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-card bg-ivory-200 animate-pulse border border-ivory-300"
              />
            ))}
          </div>
        ) : (
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 md:pb-0">
            {services.slice(0, 6).map((service, index) => {
              const title =
                language === "te" && service.title_te
                  ? service.title_te
                  : service.title_en;
              const summary =
                language === "te" && service.summary_te
                  ? service.summary_te
                  : service.summary_en;
              const Icon = categoryIcons[service.category] || Leaf;

              return (
                <Reveal
                  key={service.id}
                  delayMs={Math.min(index * 60, 300)}
                  className="snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto"
                >
                  <article className="group flex flex-col bg-white rounded-card overflow-hidden border border-ivory-300 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 h-full">
                    {/* Consistent 16:10 Landscape Crop */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900">
                      <Image
                        src={service.image_url || "/images/treatment-panchakarma.svg"}
                        alt={`${service.title_en} at Sree Sanjeevani Ayurvedha Vaidyalayam Nellore`}
                        fill
                        sizes="(max-width: 768px) 82vw, (max-width: 1200px) 45vw, 380px"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div
                      lang={language === "te" ? "te" : "en"}
                      className="p-6 flex-1 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-full bg-ivory-100 border border-ivory-300 flex items-center justify-center shrink-0">
                            <Icon
                              className="w-4 h-4 text-forest-900 group-hover:text-turmeric-500 transition-colors"
                              strokeWidth={1.75}
                            />
                          </span>
                          <span className="text-sm font-medium text-ink-body">
                            {service.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-heading font-semibold text-ink-heading group-hover:text-forest-900 transition-colors leading-snug">
                          {title}
                        </h3>

                        <p className="text-sm sm:text-base text-ink-body line-clamp-2 leading-relaxed">
                          {summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-ivory-200 flex items-center justify-between">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-terracotta-500 transition-colors"
                        >
                          <span>{t.servicesSection.learnMore}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/book?service=${service.id}`}
                          className="text-sm font-semibold text-terracotta-600 hover:text-terracotta-700"
                        >
                          {t.servicesSection.bookThis}
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-sm text-ink-body text-center">
          Our Commitment: honest diagnosis, no guaranteed-cure claims. Therapies follow individualized assessment.
        </p>
      </div>
    </section>
  );
}
