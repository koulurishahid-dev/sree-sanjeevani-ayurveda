"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Printer,
  MessageCircle,
  ExternalLink,
  Info,
  Video,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service, AppointmentRequest, ConsultationMode, OnlinePlatform } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { STANDARD_TIME_SLOTS, formatDate, buildWhatsAppLink } from "@/lib/utils";
import { appointmentBookingSchema } from "@/lib/validation";

export default function AppointmentForm() {
  const { language, t } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    email: "",
    service_id: preselectedService || "",
    service_name: "",
    requested_date: "",
    requested_time_slot: "",
    consultation_mode: "in_clinic" as ConsultationMode,
    online_platform: "Google Meet" as OnlinePlatform,
    non_sensitive_message: "",
    consent_obtained: false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentRequest | null>(null);

  const todayStr = new Date().toISOString().split("T")[0];

  useEffect(() => {
    async function loadServices() {
      const data = await clinicStore.getServices();
      const active = data.filter((s) => s.is_active);
      setServices(active);

      if (preselectedService) {
        const found = active.find((s) => s.id === preselectedService || s.slug === preselectedService);
        if (found) {
          setFormData((prev) => ({
            ...prev,
            service_id: found.id,
            service_name: found.title_en,
          }));
        }
      } else if (active.length > 0 && !formData.service_id) {
        setFormData((prev) => ({
          ...prev,
          service_id: active[0].id,
          service_name: active[0].title_en,
        }));
      }
    }
    loadServices();
  }, [preselectedService]);

  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sId = e.target.value;
    const selected = services.find((s) => s.id === sId);
    setFormData((prev) => ({
      ...prev,
      service_id: sId,
      service_name: selected ? selected.title_en : "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setErrors({});

    const result = appointmentBookingSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await clinicStore.createAppointment({
        patient_name: formData.patient_name,
        phone: formData.phone,
        email: formData.email,
        service_id: formData.service_id,
        service_name: formData.service_name,
        requested_date: formData.requested_date,
        requested_time_slot: formData.requested_time_slot,
        consultation_mode: formData.consultation_mode,
        online_platform: formData.consultation_mode === "online_video" ? formData.online_platform : undefined,
        non_sensitive_message: formData.non_sensitive_message,
        consent_obtained: formData.consent_obtained,
      });

      if (!res.success) {
        setServerError(res.error || "This appointment slot is currently full. Please choose another time.");
      } else if (res.appointment) {
        setConfirmedBooking(res.appointment);
      }
    } catch (err: any) {
      setServerError("An error occurred while reserving your slot. Please try again or contact the clinic via phone.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Direct WhatsApp Booking Flow
  const modeSummary =
    formData.consultation_mode === "online_video"
      ? `Online Video (${formData.online_platform})`
      : "In-Clinic Visit (Nellore)";

  const quickWhatsAppBookingUrl = buildWhatsAppLink(
    "919440285678",
    `Namaste Dr. Jamal Khan, I would like to book a consultation at Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore.\nMode: ${modeSummary}\nName: ${formData.patient_name || "[My Name]"}\nPhone: ${formData.phone || "[My Phone]"}\nConsultation: ${formData.service_name || "Ayurvedic Consultation"}\nDate: ${formData.requested_date || "[Preferred Date]"}\nTime: ${formData.requested_time_slot || "[Preferred Time]"}`
  );

  // If Confirmed Booking Summary
  if (confirmedBooking) {
    const confirmedModeText =
      confirmedBooking.consultation_mode === "online_video"
        ? `Online Video (${confirmedBooking.online_platform || "Google Meet"})`
        : "In-Clinic Visit (Nellore)";

    const whatsappEnquiry = buildWhatsAppLink(
      "919440285678",
      `Namaste Dr. Jamal Khan, I have submitted an appointment request at Sree Sanjeevani Ayurvedha Vaidyalayam.\nReference: ${confirmedBooking.reference_no}\nMode: ${confirmedModeText}\nPatient: ${confirmedBooking.patient_name}\nDate: ${formatDate(confirmedBooking.requested_date)}\nSlot: ${confirmedBooking.requested_time_slot}\nService: ${confirmedBooking.service_name}`
    );

    return (
      <div className="max-w-2xl mx-auto my-6 p-6 sm:p-10 bg-white rounded-3xl border border-ivory-300 shadow-xl print:m-0 print:p-0 print:border-none print:shadow-none animate-fadeIn">
        <div className="text-center space-y-3 pb-6 border-b border-ivory-200">
          <div className="w-14 h-14 rounded-full bg-forest-50 text-emerald-700 mx-auto flex items-center justify-center border border-emerald-300">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-forest-50 px-3.5 py-1 rounded-full border border-emerald-200 inline-block">
            {t.appointment.successTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-900">
            Appointment Request Registered
          </h2>
          <p className="text-xs sm:text-sm text-forest-700 max-w-md mx-auto">
            {t.appointment.importantNotice}
          </p>
        </div>

        {/* Confirmation Summary Card */}
        <div className="my-6 p-6 rounded-2xl bg-ivory-100 border border-ivory-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
            <span className="text-xs text-forest-700 font-bold uppercase tracking-wider">
              {t.appointment.bookingRef}
            </span>
            <span className="text-base font-extrabold font-mono text-forest-900 bg-white px-3 py-1 rounded-lg border border-ivory-300 shadow-xs">
              {confirmedBooking.reference_no}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <span className="text-forest-600 block text-xs font-medium">Patient Name:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.patient_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Contact Phone:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.phone}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Consultation Type:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.service_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Requested Slot:</span>
              <span className="font-bold text-forest-900">
                {formatDate(confirmedBooking.requested_date)} • {confirmedBooking.requested_time_slot}
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-forest-600 block text-xs font-medium">Consultation Mode:</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-forest-900 mt-0.5">
                {confirmedBooking.consultation_mode === "online_video" ? (
                  <>
                    <Video className="w-4 h-4 text-turmeric-600" />
                    <span>
                      Online Video Consultation ({confirmedBooking.online_platform || "Google Meet"}) — Meeting link will be shared via WhatsApp/Email upon confirmation
                    </span>
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>In-Clinic Visit (Trunk Road, Nellore)</span>
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-ivory-200 text-xs text-forest-700 space-y-1">
            <div>
              <strong>Clinic:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam (Dr. Jamal Khan)
            </div>
            <div>
              <strong>Location:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP 524001
            </div>
            <div className="pt-1">
              <strong>Status:</strong>{" "}
              <span className="capitalize font-bold text-emerald-800 bg-forest-50 px-2 py-0.5 rounded border border-emerald-200">
                Slot Reserved (Pending Clinic Phone Confirmation)
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2 no-print">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-emerald transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm via WhatsApp</span>
            </a>

            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-900 hover:bg-forest-950 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <Printer className="w-4 h-4 text-mint-300" />
              <span>Print / Save Booking Slip</span>
            </button>
          </div>

          <button
            onClick={() => {
              setConfirmedBooking(null);
              setFormData({
                patient_name: "",
                phone: "",
                email: "",
                service_id: services[0]?.id || "",
                service_name: services[0]?.title_en || "",
                requested_date: "",
                requested_time_slot: "",
                consultation_mode: "in_clinic",
                online_platform: "Google Meet",
                non_sensitive_message: "",
                consent_obtained: false,
              });
            }}
            className="w-full py-2.5 text-center text-xs text-emerald-700 hover:text-emerald-900 font-bold"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="appointment-form" className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-xl">
      {/* Title & Process Indicator */}
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-forest-50 border border-emerald-200 px-3.5 py-1 rounded-full">
          {t.appointment.badge}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-900 mt-2">
          {t.appointment.formTitle}
        </h2>
        <p className="text-xs sm:text-sm text-forest-700 mt-1">
          {t.appointment.subtitle}
        </p>
      </div>

      {/* Backend Status Notice */}
      <div className="mb-6 p-3.5 rounded-2xl bg-ivory-100 border border-ivory-200 flex items-start gap-2.5 text-xs text-forest-800">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          {isSupabaseConfigured ? (
            <span>Connected to clinic database. Real-time slot reservations are verified.</span>
          ) : (
            <span>
              <strong>Note:</strong> Slot requests are recorded in the clinic booking system. Our reception will contact you by phone or WhatsApp to finalize your consultation time.
            </span>
          )}
        </div>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>{serverError}</div>
        </div>
      )}

      {/* Appointment Form */}
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Consultation Mode Selector (In-Clinic vs Online Video) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-2">
            Consultation Mode *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, consultation_mode: "in_clinic" })}
              className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                formData.consultation_mode === "in_clinic"
                  ? "bg-forest-50 border-forest-900 ring-2 ring-forest-900/15"
                  : "bg-ivory-100/60 border-ivory-300 hover:border-forest-400"
              }`}
            >
              <MapPin
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  formData.consultation_mode === "in_clinic" ? "text-forest-900" : "text-earth-600"
                }`}
              />
              <div>
                <div className="text-sm font-bold text-forest-900">In-Clinic Visit</div>
                <div className="text-[11px] text-forest-700">
                  Trunk Road, Nellore • Nadi Pariksha &amp; Therapies
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, consultation_mode: "online_video" })}
              className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                formData.consultation_mode === "online_video"
                  ? "bg-turmeric-50 border-turmeric-600 ring-2 ring-turmeric-500/20"
                  : "bg-ivory-100/60 border-ivory-300 hover:border-turmeric-500"
              }`}
            >
              <Video
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  formData.consultation_mode === "online_video" ? "text-turmeric-700" : "text-earth-600"
                }`}
              />
              <div>
                <div className="text-sm font-bold text-forest-900">Online Video Consult</div>
                <div className="text-[11px] text-forest-700">
                  Google Meet / Zoom • Prakriti &amp; Diet Guidance
                </div>
              </div>
            </button>
          </div>

          {formData.consultation_mode === "online_video" && (
            <div className="mt-3 p-3.5 rounded-2xl bg-turmeric-50/70 border border-turmeric-300 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-forest-900">
                  Preferred Video Platform:
                </span>
                <div className="flex items-center gap-2">
                  {(["Google Meet", "Zoom"] as OnlinePlatform[]).map((platform) => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => setFormData({ ...formData, online_platform: platform })}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                        formData.online_platform === platform
                          ? "bg-forest-900 text-white border-forest-900"
                          : "bg-white text-forest-900 border-ivory-300 hover:border-forest-500"
                      }`}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-earth-800 leading-relaxed">
                <strong>How it works:</strong> After Dr. Jamal Khan&apos;s team confirms your slot, your private {formData.online_platform} link will be sent to your WhatsApp &amp; email.
              </p>
            </div>
          )}
        </div>

        {/* Patient Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-emerald-600" />
            <span>Patient Full Name *</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. K. Venkata Raman"
            value={formData.patient_name}
            onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
              errors.patient_name ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/50"
            }`}
          />
          {errors.patient_name && (
            <p className="text-xs text-rose-600 mt-1">{errors.patient_name}</p>
          )}
        </div>

        {/* Contact Info (Mobile & Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Mobile Number *</span>
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9848012345"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.phone ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/50"
              }`}
            />
            {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>Email Address (Optional)</span>
            </label>
            <input
              type="email"
              placeholder="e.g. patient@gmail.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.email ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/50"
              }`}
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Preferred Consultation Type */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>Preferred Consultation / Therapy Type *</span>
          </label>
          <select
            value={formData.service_id}
            onChange={handleServiceChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors"
          >
            <option value="">-- Choose Consultation or Therapy --</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {language === "te" && s.title_te ? s.title_te : s.title_en} (~{s.duration_mins} min)
              </option>
            ))}
          </select>
          {errors.service_id && (
            <p className="text-xs text-rose-600 mt-1">{errors.service_id}</p>
          )}
        </div>

        {/* Preferred Date & Time Slot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>Preferred Date *</span>
            </label>
            <input
              type="date"
              required
              min={todayStr}
              value={formData.requested_date}
              onChange={(e) => setFormData({ ...formData, requested_date: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.requested_date ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/50"
              }`}
            />
            {errors.requested_date && (
              <p className="text-xs text-rose-600 mt-1">{errors.requested_date}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Available Time Slot *</span>
            </label>
            <select
              required
              value={formData.requested_time_slot}
              onChange={(e) => setFormData({ ...formData, requested_time_slot: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.requested_time_slot ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/50"
              }`}
            >
              <option value="">-- Select Time Slot --</option>
              {STANDARD_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.requested_time_slot && (
              <p className="text-xs text-rose-600 mt-1">{errors.requested_time_slot}</p>
            )}
          </div>
        </div>

        {/* Optional Message */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5">
            Brief Non-Sensitive Health Note (Optional)
          </label>
          <textarea
            rows={3}
            placeholder="e.g. Seeking consultation for knee joint stiffness or seasonal wellness. Please DO NOT write confidential lab test numbers."
            value={formData.non_sensitive_message}
            onChange={(e) => setFormData({ ...formData, non_sensitive_message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm text-forest-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors"
          />
          <div className="text-[11px] text-forest-700 mt-1">
            🔒 <strong>Patient Privacy:</strong> Sensitive medical scans and records must be presented in person at the clinic.
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-300">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={formData.consent_obtained}
              onChange={(e) => setFormData({ ...formData, consent_obtained: e.target.checked })}
              className="mt-1 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-ivory-300 cursor-pointer"
            />
            <span className="text-xs text-forest-900 leading-relaxed font-medium">
              I agree to the clinic privacy policy and confirm this consultation request. I understand that medical history will be reviewed confidentially in person with Dr. Jamal Khan.
            </span>
          </label>
          {errors.consent_obtained && (
            <p className="text-xs text-rose-600 mt-1 pl-7">{errors.consent_obtained}</p>
          )}
        </div>

        {/* Submit Actions */}
        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-emerald hover:shadow-lg transition-all duration-200 border border-emerald-500 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Submitting Consultation Request...</span>
              </>
            ) : (
              <>
                <Calendar className="w-5 h-5 text-mint-200" />
                <span>Confirm Appointment Request</span>
              </>
            )}
          </button>

          {/* Optional WhatsApp Booking Flow Button */}
          <a
            href={quickWhatsAppBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-bold text-xs sm:text-sm border border-emerald-600 transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-mint-300" />
            <span>Prefer Booking via WhatsApp? Click Here</span>
          </a>
        </div>
      </form>
    </div>
  );
}
