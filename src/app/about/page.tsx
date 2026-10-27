import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, HeartPulse, Sparkles, Award, MapPin, CheckCircle2, Calendar, Phone } from "lucide-react";

export const metadata = {
  title: "About the Clinic | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Learn about Sree Sanjeevani Ayurvedha Vaidyalayam in Nellore, Andhra Pradesh. Dedicated to classical Ayurvedic healing, Kerala Panchakarma Chikitsa, and ethical patient care.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory-50 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-forest-900 text-ivory-50 py-16 sm:py-20 border-b border-forest-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-forest-700">
              Heritage of Healing • Nellore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-ivory-50 leading-tight">
              Sree Sanjeevani Ayurvedha Vaidyalayam
            </h1>
            <p className="text-base sm:text-lg text-ivory-200 mt-4 leading-relaxed">
              Rooted in the timeless wisdom of classical Ayurveda, our clinic in Nellore, Andhra Pradesh delivers authentic Kerala Panchakarma Chikitsa under the clinical direction of Dr. Jamal Khan.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy & Narrative Section */}
      <section className="py-16 sm:py-20 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Narrative text */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full">
                  Our Foundational Ethos
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-900 mt-2">
                  Classical Healing Without Commercial Compromise
                </h2>
              </div>

              <p className="text-sm sm:text-base text-forest-800 leading-relaxed">
                At Sree Sanjeevani Ayurvedha Vaidyalayam, Ayurveda is practiced not as an ordinary wellness trend, but as a rigorous, individualized clinical science (*Shastra*). Founded with the vision of bringing classical Kerala therapeutic standards to Nellore, we focus on treating the underlying causes of chronic imbalances rather than masking transient symptoms.
              </p>

              <p className="text-sm sm:text-base text-forest-800 leading-relaxed">
                Every consultation begins with comprehensive *Ashtavidha Pariksha* (Eight-fold clinical examination), with primary emphasis on *Nadi Pariksha* (Pulse Diagnosis). By identifying constitutional doshic vitiations (*Vata, Pitta, Kapha*), Dr. Jamal Khan crafts personalized treatment regimens blending authentic Panchakarma therapies, therapeutic herbal decoctions (*Kashayams*), and dietary discipline (*Pathya Ahara*).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-ivory-300 shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-forest-600 mb-2" />
                  <h3 className="text-sm font-bold text-forest-900">Classical Lineage</h3>
                  <p className="text-xs text-forest-700 mt-1">
                    Therapies adhere strictly to the authentic texts of Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-ivory-300 shadow-sm">
                  <Sparkles className="w-6 h-6 text-forest-600 mb-2" />
                  <h3 className="text-sm font-bold text-forest-900">GMP Certified Medicinals</h3>
                  <p className="text-xs text-forest-700 mt-1">
                    All herbal oils, tailams, and arishtams are sourced from time-tested Kerala Ayurvedic pharmacies.
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Image Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-ivory-300">
                <div className="relative h-80 sm:h-96 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=80"
                    alt="Authentic Ayurvedic therapy room and brass oil bowl"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-ivory-50">
                    <span className="text-xs text-gold-400 font-bold uppercase tracking-wider block">
                      Nellore Therapy Facility
                    </span>
                    <p className="text-sm font-medium mt-1">
                      Hygienic, serene treatment rooms designed for traditional Kerala therapies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Integrity */}
      <section className="py-16 bg-white border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-900">
              Our Clinical Standards & Patient Safety
            </h2>
            <p className="text-sm text-forest-700 mt-2">
              We hold patient dignity, clinical honesty, and statutory medical compliance as our supreme priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-ivory-50 border border-ivory-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest-600 text-gold-300 flex items-center justify-center font-bold">
                01
              </div>
              <h3 className="text-base font-bold text-forest-900 font-heading">
                Zero Miracle Claims
              </h3>
              <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                We never make false claims of instantaneous or guaranteed cures. Classical healing takes time, metabolic discipline, and individualized care.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-ivory-50 border border-ivory-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest-600 text-gold-300 flex items-center justify-center font-bold">
                02
              </div>
              <h3 className="text-base font-bold text-forest-900 font-heading">
                Stringent Hygiene Protocols
              </h3>
              <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                Therapy tables (*Droni*), linens, and medicinal vessels undergo thorough sanitization after every single procedure.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-ivory-50 border border-ivory-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest-600 text-gold-300 flex items-center justify-center font-bold">
                03
              </div>
              <h3 className="text-base font-bold text-forest-900 font-heading">
                Direct Physician Oversight
              </h3>
              <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                All Panchakarma regimens are monitored at every phase by Dr. Jamal Khan, ensuring precise temperature, oil selection, and post-care diet.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-sm shadow-md transition-colors"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Schedule Consultation</span>
            </Link>
            <Link
              href="/doctor"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ivory-200 hover:bg-ivory-300 text-forest-900 font-semibold text-sm transition-colors"
            >
              <span>Learn About Dr. Jamal Khan</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
