import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, HeartPulse, Sparkles, Award, MapPin, CheckCircle2, Calendar, Phone } from "lucide-react";

export const metadata = {
  title: "About the Clinic",
  description:
    "Learn about our classical Ayurvedic healing practice, Keraliya Panchakarma standards, and ethical patient care in Nellore, Andhra Pradesh.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner: Deep Forest Green with Crisp White & Emerald */}
      <section className="bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 text-white py-12 sm:py-16 border-b border-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C8921E_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-turmeric-300 bg-forest-900/90 px-4 py-1.5 rounded-full inline-block mb-3 border border-brass/50">
              Established 2008 · James Garden, Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-heading text-white leading-tight">
              Sree Sanjeevani Ayurveda Vaidyalayam
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 mt-4 leading-relaxed">
              Established in 2008 in Nellore (also listed as Sree Sanjeevani Ayurveda Vaidyasala), our clinic delivers Keraliya Panchakarma, traditional herbal formulations, spine &amp; joint care, and seasonal <em className="italic">Swarnamrutha Prashana</em> under Dr. K. Khaja Mastan, B.A.M.S.
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-3 text-xs sm:text-sm text-turmeric-300 font-medium">
              <span>★ 4.9 / 5 on Justdial (97+ Ratings)</span>
              <span className="opacity-50">•</span>
              <span>Beside Navata Transport, Nellore Bazar</span>
              <span className="opacity-50">•</span>
              <span>Cash Accepted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Narrative Section on Pure White */}
      <section className="py-16 sm:py-20 border-b border-emerald-100">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Narrative text */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                  Our Foundational Ethos
                </span>
                <h2 className="text-2xl sm:text-4xl font-semibold font-heading text-forest-950 mt-3">
                  Classical Healing Without Commercial Compromise
                </h2>
              </div>

              <p className="text-sm sm:text-base text-forest-900 leading-relaxed font-normal">
                At Sree Sanjeevani Ayurvedha Vaidyalayam, Ayurveda is practiced not as an ordinary wellness trend, but as a rigorous, individualized clinical science (*Shastra*). Founded with the vision of bringing classical Keraliya therapeutic standards to Nellore, we focus on treating the underlying causes of chronic imbalances rather than masking transient symptoms.
              </p>

              <p className="text-sm sm:text-base text-forest-900 leading-relaxed font-normal">
                Every consultation begins with comprehensive *Ashtavidha Pariksha* (Eight-fold clinical examination), with primary emphasis on *Nadi Pariksha* (Pulse Diagnosis). By identifying constitutional doshic vitiations (*Vata, Pitta, Kapha*), Dr. Khaja Mastan crafts personalized treatment regimens blending authentic Panchakarma therapies, therapeutic herbal decoctions (*Kashayams*), and dietary discipline (*Pathya Ahara*).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100 shadow-xs">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2" />
                  <h3 className="text-sm font-bold text-forest-950">Classical Lineage</h3>
                  <p className="text-xs text-forest-800 mt-1 leading-relaxed">
                    Therapies adhere strictly to the authentic texts of Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-forest-50/70 border border-emerald-100 shadow-xs">
                  <Sparkles className="w-6 h-6 text-emerald-600 mb-2" />
                  <h3 className="text-sm font-bold text-forest-950">GMP Certified Medicinals</h3>
                  <p className="text-xs text-forest-800 mt-1 leading-relaxed">
                    All herbal oils, tailams, and arishtams are sourced from time-tested Keraliya Ayurvedic pharmacies.
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Image Card with Green & White Accents */}
            <div className="lg:col-span-5">
              <div className="relative rounded-card overflow-hidden shadow-2xl border border-ivory-300">
                <div className="relative h-80 sm:h-96 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=80"
                    alt="Authentic Ayurvedic therapy room and brass oil bowl"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-xs text-turmeric-300 font-bold uppercase tracking-wider block">
                      Nellore Therapy Facility
                    </span>
                    <p className="text-sm font-semibold mt-1">
                      Hygienic, serene treatment rooms designed for traditional Keraliya therapies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Integrity */}
      <section className="py-16 bg-mist border-b border-emerald-100">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold font-heading text-forest-950">
              Our Clinical Standards & Patient Safety
            </h2>
            <p className="text-sm text-forest-800 mt-2">
              We hold patient dignity, clinical honesty, and statutory medical compliance as our supreme priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-card bg-white border border-emerald-100 shadow-card space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-emerald">
                01
              </div>
              <h3 className="text-base font-bold text-forest-950 font-heading">
                Zero Miracle Claims
              </h3>
              <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
                We never make false claims of instantaneous or guaranteed cures. Classical healing takes time, metabolic discipline, and individualized care.
              </p>
            </div>

            <div className="p-6 rounded-card bg-white border border-emerald-100 shadow-card space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-emerald">
                02
              </div>
              <h3 className="text-base font-bold text-forest-950 font-heading">
                Stringent Hygiene Protocols
              </h3>
              <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
                Therapy tables (*Droni*), linens, and medicinal vessels undergo thorough sanitization after every single procedure.
              </p>
            </div>

            <div className="p-6 rounded-card bg-white border border-emerald-100 shadow-card space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-emerald">
                03
              </div>
              <h3 className="text-base font-bold text-forest-950 font-heading">
                Direct Physician Oversight
              </h3>
              <p className="text-xs sm:text-sm text-forest-800 leading-relaxed">
                All Panchakarma regimens are monitored at every phase by Dr. Khaja Mastan, ensuring precise temperature, oil selection, and post-care diet.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald hover:shadow-lg transition-all"
            >
              <Calendar className="w-4 h-4 text-emerald-200" />
              <span>Schedule Consultation</span>
            </Link>
            <Link
              href="/doctor"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-forest-900 border border-brass/30 font-bold text-sm transition-colors"
            >
              <span>Learn About Dr. Khaja Mastan</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
