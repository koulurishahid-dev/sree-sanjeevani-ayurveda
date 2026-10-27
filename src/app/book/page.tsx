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
    <div className="py-12 sm:py-16 bg-forest-50/40 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold mb-3 border border-emerald-300">
            <HeartPulse className="w-4 h-4 text-emerald-700" />
            <span>Dedicated Patient Care • Nellore</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-forest-950 tracking-tight">
            Schedule Your Ayurvedic Consultation
          </h1>
          <p className="text-sm sm:text-base text-forest-800 mt-3 font-normal">
            Prior booking ensures sufficient time for personalized Nadi Pariksha (Pulse Examination) and health evaluation under Dr. Jamal Khan.
          </p>
        </div>

        {/* Benefits ribbon in Crisp White with Emerald Icons */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-center space-y-1 shadow-card">
            <Shield className="w-5 h-5 text-emerald-600 mx-auto" />
            <div className="text-xs font-bold text-forest-950">Zero Online Lab Sharing</div>
            <div className="text-[11px] text-forest-700 font-medium">Bring physical records directly to the clinic</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-center space-y-1 shadow-card">
            <Clock className="w-5 h-5 text-emerald-600 mx-auto" />
            <div className="text-xs font-bold text-forest-950">No Waiting Times</div>
            <div className="text-[11px] text-forest-700 font-medium">Reserved 30-minute consultation windows</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-center space-y-1 shadow-card">
            <HeartPulse className="w-5 h-5 text-emerald-600 mx-auto" />
            <div className="text-xs font-bold text-forest-950">Authentic Kerala Oils</div>
            <div className="text-[11px] text-forest-700 font-medium">GMP certified classical formulations</div>
          </div>
        </div>

        <Suspense fallback={<div className="text-center py-12 text-forest-800 font-bold">Loading booking system...</div>}>
          <AppointmentForm />
        </Suspense>
      </div>
    </div>
  );
}
