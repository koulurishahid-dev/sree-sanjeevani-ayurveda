import { Suspense } from "react";
import AppointmentForm from "@/components/booking/AppointmentForm";
import { HeartPulse } from "lucide-react";

export const metadata = {
  title: "Book Appointment",
  description:
    "Book a consultation slot in Nellore in under 30 seconds. Only free OPD slots shown, no login or payment required.",
  alternates: { canonical: "/book" },
  openGraph: { url: "/book" },
};

export default function BookAppointmentPage() {
  return (
    <div className="py-8 sm:py-12 bg-ivory min-h-screen">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-forest-900 text-xs font-semibold mb-2.5 border border-ivory-300 shadow-xs">
            <HeartPulse className="w-3.5 h-3.5 text-turmeric-600" />
            <span>Sree Sanjeevani Ayurveda · Nellore</span>
          </div>
          <h1 className="font-heading font-semibold text-ink-heading text-3xl sm:text-4xl">
            Book Appointment
          </h1>
        </div>

        <Suspense
          fallback={
            <div className="max-w-xl mx-auto h-80 rounded-card bg-white border border-ivory-300 animate-pulse" />
          }
        >
          <AppointmentForm />
        </Suspense>
      </div>
    </div>
  );
}
