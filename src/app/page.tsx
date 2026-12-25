import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import DoctorIntro from "@/components/home/DoctorIntro";
import ServicesOverview from "@/components/home/ServicesOverview";
import PanchakarmaHighlight from "@/components/home/PanchakarmaHighlight";
import HealthTipsVideoPreview from "@/components/home/HealthTipsVideoPreview";
import VerifiedFeedbackSection from "@/components/home/VerifiedFeedbackSection";
import LocationHoursSection from "@/components/home/LocationHoursSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesOverview />
      <DoctorIntro />
      <PanchakarmaHighlight />
      <HealthTipsVideoPreview />
      <VerifiedFeedbackSection />
      <LocationHoursSection />
    </>
  );
}
