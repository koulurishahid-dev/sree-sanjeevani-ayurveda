import { Suspense } from "react";
import AppointmentForm from "@/components/booking/AppointmentForm";
import { Shield, Clock, HeartPulse } from "lucide-react";

export const metadata = {
  title: "Book an Appointment | Sree Sanjeevani Ayurvedha Vaidyalayam Nellore",
  description:
    "Schedule an authentic Ayurvedic consultation or Kerala Panchakarma therapy with Dr. Jamal Khan in Nellore. Fast confirmation and dedicated appointment slots.",
};

export default function BookAppointmentPage() {
  return (
    <div className="py-12 sm:py-16 bg-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-semibold mb-3 border border-forest-200">
            <HeartPulse className="w-3.5 h-3.5 text-forest-600" />
            <span>Dedicated Patient Care • Nellore</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-forest-900 tracking-tight">
            Schedule Your Ayurvedic Consultation
          </h1>
          <p className="text-sm sm:text-base text-forest-700 mt-2">
            Prior booking ensures sufficient time for personalized Nadi Pariksha (Pulse Examination) and health evaluation under Dr. Jamal Khan.
          </p>
        </div>

        {/* Benefits ribbon */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="p-4 rounded-2xl bg-white border border-ivory-300 text-center space-y-1 shadow-sm">
            <Shield className="w-5 h-5 text-forest-600 mx-auto" />
            <div className="text-xs font-bold text-forest-900">Zero Online Lab Sharing</div>
            <div className="text-[11px] text-forest-600">Bring physical records directly to the clinic</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-ivory-300 text-center space-y-1 shadow-sm">
            <Clock className="w-5 h-5 text-forest-600 mx-auto" />
            <div className="text-xs font-bold text-forest-900">No Waiting Times</div>
            <div className="text-[11px] text-forest-600">Reserved 30-minute consultation windows</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-ivory-300 text-center space-y-1 shadow-sm">
            <HeartPulse className="w-5 h-5 text-forest-600 mx-auto" />
            <div className="text-xs font-bold text-forest-900">Authentic Kerala Oils</div>
            <div className="text-[11px] text-forest-600">GMP certified classical formulations</div>
          </div>
        </div>

        <Suspense fallback={<div className="text-center py-12 text-forest-800">Loading booking system...</div>}>
          <AppointmentForm />
        </Suspense>
      </div>
    </div>
  );
}
