import HeroSection from "@/components/home/HeroSection";
import DoctorIntro from "@/components/home/DoctorIntro";
import ServicesOverview from "@/components/home/ServicesOverview";
import PanchakarmaHighlight from "@/components/home/PanchakarmaHighlight";
import HealthTipsVideoPreview from "@/components/home/HealthTipsVideoPreview";
import VerifiedFeedbackSection from "@/components/home/VerifiedFeedbackSection";
import LocationHoursSection from "@/components/home/LocationHoursSection";
import FAQSection from "@/components/home/FAQSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DoctorIntro />
      <ServicesOverview />
      <PanchakarmaHighlight />
      <HealthTipsVideoPreview />
      <VerifiedFeedbackSection />
      <LocationHoursSection />
      <FAQSection />
    </>
  );
}
