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
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Service, AppointmentRequest } from "@/lib/types";
import { clinicStore } from "@/lib/store";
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
    non_sensitive_message: "",
    consent_obtained: false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentRequest | null>(null);

  // Set min date to today's date in YYYY-MM-DD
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

    // Client-side schema validation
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
      // Direct store submission with fallback resilience
      const res = await clinicStore.createAppointment({
        patient_name: formData.patient_name,
        phone: formData.phone,
        email: formData.email,
        service_id: formData.service_id,
        service_name: formData.service_name,
        requested_date: formData.requested_date,
        requested_time_slot: formData.requested_time_slot,
        non_sensitive_message: formData.non_sensitive_message,
        consent_obtained: formData.consent_obtained,
      });

      if (!res.success) {
        setServerError(res.error || "Unable to reserve this slot.");
      } else if (res.appointment) {
        setConfirmedBooking(res.appointment);
      }
    } catch (err: any) {
      setServerError("An error occurred while booking. Please try again or contact the clinic directly.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // If appointment is confirmed, render the Confirmation Receipt Slip
  if (confirmedBooking) {
    const whatsappEnquiry = buildWhatsAppLink(
      "919440285678",
      `Namaste Dr. Jamal Khan, I have booked an appointment at Sree Sanjeevani Ayurvedha Vaidyalayam.\nReference: ${confirmedBooking.reference_no}\nPatient: ${confirmedBooking.patient_name}\nDate: ${formatDate(confirmedBooking.requested_date)}\nSlot: ${confirmedBooking.requested_time_slot}\nService: ${confirmedBooking.service_name}`
    );

    return (
      <div className="max-w-2xl mx-auto my-8 p-6 sm:p-10 bg-white rounded-3xl border border-ivory-300 shadow-xl print:m-0 print:p-0 print:border-none print:shadow-none animate-fadeIn">
        <div className="text-center space-y-3 pb-6 border-b border-ivory-300">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
            {t.appointment.successTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-900">
            Appointment Request Registered
          </h2>
          <p className="text-sm text-forest-700 max-w-md mx-auto">
            {t.appointment.importantNotice}
          </p>
        </div>

        {/* Receipt Details Box */}
        <div className="my-6 p-6 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
            <span className="text-xs text-sage-800 font-semibold uppercase tracking-wider">
              {t.appointment.bookingRef}
            </span>
            <span className="text-base font-extrabold font-mono text-forest-900 bg-gold-200/60 px-3 py-1 rounded-md border border-gold-400/40">
              {confirmedBooking.reference_no}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <span className="text-forest-600 block text-xs">Patient Name:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.patient_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs">Contact Phone:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.phone}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs">Consultation / Therapy:</span>
              <span className="font-bold text-forest-900">{confirmedBooking.service_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs">Appointment Date & Time:</span>
              <span className="font-bold text-forest-900">
                {formatDate(confirmedBooking.requested_date)} • {confirmedBooking.requested_time_slot}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-ivory-200 text-xs text-forest-700 space-y-1">
            <div>
              <strong>Clinic:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam (Dr. Jamal Khan)
            </div>
            <div>
              <strong>Address:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP 524001
            </div>
            <div>
              <strong>Status:</strong>{" "}
              <span className="capitalize font-semibold text-amber-700">
                {confirmedBooking.status} (Slot reserved pending clinic confirmation)
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2 no-print">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm via WhatsApp</span>
            </a>

            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm transition-colors"
            >
              <Printer className="w-4 h-4 text-gold-400" />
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
                non_sensitive_message: "",
                consent_obtained: false,
              });
            }}
            className="w-full py-2.5 text-center text-xs text-forest-700 hover:text-forest-900 font-semibold"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-xl">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-forest-600 bg-sage-200 px-3 py-1 rounded-full">
          {t.appointment.badge}
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-900 mt-2">
          {t.appointment.formTitle}
        </h2>
        <p className="text-xs sm:text-sm text-forest-700 mt-1">
          {t.appointment.subtitle}
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>{serverError}</div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Patient Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-forest-600" />
            <span>{t.appointment.nameLabel} *</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. K. Venkata Raman"
            value={formData.patient_name}
            onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors ${
              errors.patient_name ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-50/50"
            }`}
          />
          {errors.patient_name && (
            <p className="text-xs text-rose-600 mt-1">{errors.patient_name}</p>
          )}
        </div>

        {/* Contact Info (Phone & Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-forest-600" />
              <span>{t.appointment.phoneLabel} *</span>
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9848012345"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors ${
                errors.phone ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-50/50"
              }`}
            />
            {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-forest-600" />
              <span>{t.appointment.emailLabel}</span>
            </label>
            <input
              type="email"
              placeholder="e.g. patient@gmail.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors ${
                errors.email ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-50/50"
              }`}
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Service Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-forest-600" />
            <span>{t.appointment.serviceLabel} *</span>
          </label>
          <select
            value={formData.service_id}
            onChange={handleServiceChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors"
          >
            <option value="">-- Choose Therapy / Consultation --</option>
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

        {/* Date and Time Slot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-forest-600" />
              <span>{t.appointment.dateLabel} *</span>
            </label>
            <input
              type="date"
              required
              min={todayStr}
              value={formData.requested_date}
              onChange={(e) => setFormData({ ...formData, requested_date: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors ${
                errors.requested_date ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-50/50"
              }`}
            />
            {errors.requested_date && (
              <p className="text-xs text-rose-600 mt-1">{errors.requested_date}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-forest-600" />
              <span>{t.appointment.timeLabel} *</span>
            </label>
            <select
              required
              value={formData.requested_time_slot}
              onChange={(e) => setFormData({ ...formData, requested_time_slot: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors ${
                errors.requested_time_slot ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-50/50"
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

        {/* Non-sensitive note */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-900 mb-1.5">
            {t.appointment.messageLabel}
          </label>
          <textarea
            rows={3}
            placeholder={t.appointment.messagePlaceholder}
            value={formData.non_sensitive_message}
            onChange={(e) => setFormData({ ...formData, non_sensitive_message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-ivory-300 bg-ivory-50/50 text-sm text-forest-900 focus:ring-2 focus:ring-gold-400 focus:border-forest-600 transition-colors"
          />
          <div className="text-[11px] text-sage-800 mt-1">
            🔒 <strong>Healthcare Privacy:</strong> Do not enter lab test numbers, confidential scan records, or private history here. Please bring physical records to the consultation.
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
              className="mt-1 w-4 h-4 rounded text-forest-600 focus:ring-gold-400 border-ivory-400 cursor-pointer"
            />
            <span className="text-xs text-forest-900 leading-relaxed">
              {t.appointment.consentLabel}
            </span>
          </label>
          {errors.consent_obtained && (
            <p className="text-xs text-rose-600 mt-1.5 pl-7">{errors.consent_obtained}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 border border-gold-400/40 disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-ivory-50 border-t-transparent rounded-full animate-spin" />
              <span>{t.appointment.submitting}</span>
            </>
          ) : (
            <>
              <Calendar className="w-5 h-5 text-gold-400" />
              <span>{t.appointment.submitButton}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
