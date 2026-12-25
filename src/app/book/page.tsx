import { Suspense } from "react";
import AppointmentForm from "@/components/booking/AppointmentForm";
import { Shield, Clock, Car, HeartPulse } from "lucide-react";

export const metadata = {
  title: "Book an Appointment | Sree Sanjeevani Ayurveda Vaidyasala Nellore",
  description:
    "Schedule an authentic Ayurvedic consultation or Kerala Panchakarma therapy with Dr. Khaja Mastan in Nellore. Live slot availability, instant booking reference, and WhatsApp confirmation.",
};

export default function BookAppointmentPage() {
  return (
    <div className="py-10 sm:py-14 bg-ivory min-h-screen">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-forest-900 text-xs font-semibold mb-3 border border-ivory-300 shadow-xs">
            <HeartPulse className="w-4 h-4 text-turmeric-600" />
            <span>Sree Sanjeevani Ayurveda Vaidyasala · Nellore</span>
          </div>
          <h1 className="font-heading font-semibold text-ink-heading tracking-tight">
            Schedule Your Consultation
          </h1>
          <p className="text-sm sm:text-base text-ink-body mt-2">
            Reserve a real-time slot for <em className="italic">Nadi Pariksha</em> or Kerala Panchakarma therapy under Dr. Khaja Mastan, B.A.M.S.
          </p>
        </div>

        {/* Highlights Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
          <div className="p-4 rounded-card bg-white border border-ivory-300 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-forest-900" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink-heading">Live Slot Availability</div>
              <div className="text-xs text-ink-body truncate">Mon–Sat 9 AM–10 PM · Sun to 10:30 PM</div>
            </div>
          </div>
          <div className="p-4 rounded-card bg-white border border-ivory-300 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-forest-900" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink-heading">Privacy First</div>
              <div className="text-xs text-ink-body truncate">Bring physical reports to the clinic</div>
            </div>
          </div>
          <div className="p-4 rounded-card bg-white border border-ivory-300 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-ivory-100 border border-turmeric-300/60 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5 text-forest-900" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink-heading">Parking &amp; Cash Accepted</div>
              <div className="text-xs text-ink-body truncate">On-site parking · James Garden, Nellore</div>
            </div>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="max-w-site mx-auto h-96 rounded-card bg-white border border-ivory-300 animate-pulse flex items-center justify-center text-ink-body font-medium">
              Loading booking system...
            </div>
          }
        >
          <AppointmentForm />
        </Suspense>
      </div>
    </div>
  );
}
