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

  if (confirmedBooking) {
    const whatsappEnquiry = buildWhatsAppLink(
      "919440285678",
      `Namaste Dr. Jamal Khan, I have booked an appointment at Sree Sanjeevani Ayurvedha Vaidyalayam.\nReference: ${confirmedBooking.reference_no}\nPatient: ${confirmedBooking.patient_name}\nDate: ${formatDate(confirmedBooking.requested_date)}\nSlot: ${confirmedBooking.requested_time_slot}\nService: ${confirmedBooking.service_name}`
    );

    return (
      <div className="max-w-2xl mx-auto my-8 p-6 sm:p-10 bg-white rounded-3xl border-2 border-emerald-100 shadow-2xl print:m-0 print:p-0 print:border-none print:shadow-none animate-fadeIn">
        <div className="text-center space-y-3 pb-6 border-b border-emerald-100">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center border-2 border-emerald-300">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 inline-block">
            {t.appointment.successTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-950">
            Appointment Request Registered
          </h2>
          <p className="text-sm text-forest-800 max-w-md mx-auto">
            {t.appointment.importantNotice}
          </p>
        </div>

        {/* Receipt Details Box (Clean Green & White) */}
        <div className="my-6 p-6 rounded-2xl bg-forest-50/60 border border-emerald-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
            <span className="text-xs text-forest-700 font-bold uppercase tracking-wider">
              {t.appointment.bookingRef}
            </span>
            <span className="text-base font-extrabold font-mono text-emerald-900 bg-white px-3 py-1 rounded-lg border border-emerald-300 shadow-xs">
              {confirmedBooking.reference_no}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <span className="text-forest-600 block text-xs font-medium">Patient Name:</span>
              <span className="font-bold text-forest-950">{confirmedBooking.patient_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Contact Phone:</span>
              <span className="font-bold text-forest-950">{confirmedBooking.phone}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Consultation / Therapy:</span>
              <span className="font-bold text-forest-950">{confirmedBooking.service_name}</span>
            </div>
            <div>
              <span className="text-forest-600 block text-xs font-medium">Appointment Date & Time:</span>
              <span className="font-bold text-forest-950">
                {formatDate(confirmedBooking.requested_date)} • {confirmedBooking.requested_time_slot}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-emerald-100 text-xs text-forest-800 space-y-1">
            <div>
              <strong>Clinic:</strong> Sree Sanjeevani Ayurvedha Vaidyalayam (Dr. Jamal Khan)
            </div>
            <div>
              <strong>Address:</strong> Trunk Road, Opp. Children&apos;s Park, Nellore, AP 524001
            </div>
            <div>
              <strong>Status:</strong>{" "}
              <span className="capitalize font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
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
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all shadow-emerald"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm via WhatsApp</span>
            </a>

            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-900 hover:bg-forest-950 text-white font-bold text-sm transition-colors"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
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
            className="w-full py-2.5 text-center text-xs text-emerald-700 hover:text-emerald-900 font-bold"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-100 shadow-2xl">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-3.5 py-1 rounded-full">
          {t.appointment.badge}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-forest-950 mt-2">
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

      {/* Form with Clean Green & White Inputs */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Patient Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.appointment.nameLabel} *</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. K. Venkata Raman"
            value={formData.patient_name}
            onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
              errors.patient_name ? "border-rose-400 bg-rose-50/30" : "border-emerald-200 bg-white"
            }`}
          />
          {errors.patient_name && (
            <p className="text-xs text-rose-600 mt-1">{errors.patient_name}</p>
          )}
        </div>

        {/* Contact Info (Phone & Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.appointment.phoneLabel} *</span>
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9848012345"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.phone ? "border-rose-400 bg-rose-50/30" : "border-emerald-200 bg-white"
              }`}
            />
            {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.appointment.emailLabel}</span>
            </label>
            <input
              type="email"
              placeholder="e.g. patient@gmail.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.email ? "border-rose-400 bg-rose-50/30" : "border-emerald-200 bg-white"
              }`}
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Service Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.appointment.serviceLabel} *</span>
          </label>
          <select
            value={formData.service_id}
            onChange={handleServiceChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors"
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
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.appointment.dateLabel} *</span>
            </label>
            <input
              type="date"
              required
              min={todayStr}
              value={formData.requested_date}
              onChange={(e) => setFormData({ ...formData, requested_date: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.requested_date ? "border-rose-400 bg-rose-50/30" : "border-emerald-200 bg-white"
              }`}
            />
            {errors.requested_date && (
              <p className="text-xs text-rose-600 mt-1">{errors.requested_date}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.appointment.timeLabel} *</span>
            </label>
            <select
              required
              value={formData.requested_time_slot}
              onChange={(e) => setFormData({ ...formData, requested_time_slot: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors ${
                errors.requested_time_slot ? "border-rose-400 bg-rose-50/30" : "border-emerald-200 bg-white"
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
          <label className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
            {t.appointment.messageLabel}
          </label>
          <textarea
            rows={3}
            placeholder={t.appointment.messagePlaceholder}
            value={formData.non_sensitive_message}
            onChange={(e) => setFormData({ ...formData, non_sensitive_message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-white text-sm text-forest-950 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-600 transition-colors"
          />
          <div className="text-[11px] text-emerald-800 mt-1 font-medium">
            🔒 <strong>Healthcare Privacy:</strong> Do not enter lab test numbers, confidential scan records, or private history here. Please bring physical records to the consultation.
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="p-4 rounded-2xl bg-forest-50 border border-emerald-200">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={formData.consent_obtained}
              onChange={(e) => setFormData({ ...formData, consent_obtained: e.target.checked })}
              className="mt-1 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-emerald-300 cursor-pointer"
            />
            <span className="text-xs text-forest-900 leading-relaxed font-medium">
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
          className="w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-emerald hover:shadow-lg transition-all duration-200 border-2 border-emerald-500 disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{t.appointment.submitting}</span>
            </>
          ) : (
            <>
              <Calendar className="w-5 h-5 text-white" />
              <span>{t.appointment.submitButton}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
