import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import DoctorIntro from "@/components/home/DoctorIntro";
import ServicesOverview from "@/components/home/ServicesOverview";
import PanchakarmaHighlight from "@/components/home/PanchakarmaHighlight";
import HealthTipsVideoPreview from "@/components/home/HealthTipsVideoPreview";
import VerifiedFeedbackSection from "@/components/home/VerifiedFeedbackSection";
import LocationHoursSection from "@/components/home/LocationHoursSection";
import FAQSection from "@/components/home/FAQSection";
import { clinicFAQs } from "@/data/clinicData";

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: clinicFAQs.map((faq) => ({
      "@type": "Question",
      name: faq.question_en,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer_en,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <TrustBar />
      <ServicesOverview />
      <DoctorIntro />
      <PanchakarmaHighlight />
      <HealthTipsVideoPreview />
      <VerifiedFeedbackSection />
      <LocationHoursSection />
      <FAQSection />
    </>
  );
}
