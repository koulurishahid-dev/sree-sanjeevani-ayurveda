import HeroSection from "@/components/home/HeroSection";
import WhereDoesItHurt from "@/components/home/WhereDoesItHurt";
import OilThreadTimeline from "@/components/home/OilThreadTimeline";
import ServicesOverview from "@/components/home/ServicesOverview";
import VerifiedFeedbackSection from "@/components/home/VerifiedFeedbackSection";
import LocationHoursSection from "@/components/home/LocationHoursSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhereDoesItHurt />
      <OilThreadTimeline />
      <ServicesOverview />
      <VerifiedFeedbackSection />
      <LocationHoursSection />
    </>
  );
}
