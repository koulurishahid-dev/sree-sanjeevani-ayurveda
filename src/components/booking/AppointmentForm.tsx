"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Printer,
  MessageCircle,
  Video,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Navigation,
  Car,
  Sparkles,
  Sun,
  Sunset,
  Moon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Service,
  AppointmentRequest,
  ConsultationMode,
  OnlinePlatform,
} from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  formatDate,
  formatCurrency,
  toLocalDateString,
  getTimeSlotsForDate,
  buildWhatsAppLink,
  buildGoogleCalendarLink,
} from "@/lib/utils";
import { appointmentBookingSchema } from "@/lib/validation";

const MAX_SLOT_CAPACITY = 2;
const CLINIC_PHONE = "+91 70756 49399";
const CLINIC_WHATSAPP = "917075649399";
const CLINIC_ADDRESS =
  "Door No. 15/02/12, Beside Navata Transport, Opposite Ward Sachivalayam, Near Atmakur Bus Stand, James Garden, Ramamurthy Nagar, Nellore, AP 524001";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurveda+Vaidyalayam+Beside+Navata+Transport+James+Garden+Nellore";

type Step = 1 | 2 | 3;

export default function AppointmentForm() {
  const { language, t } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const todayStr = useMemo(() => toLocalDateString(new Date()), []);

  const quickDates = useMemo(() => {
    const arr: { value: string; dayShort: string; dayNum: number; monthShort: string; tag?: string }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      arr.push({
        value: toLocalDateString(d),
        dayShort: d.toLocaleDateString("en-IN", { weekday: "short" }),
        dayNum: d.getDate(),
        monthShort: d.toLocaleDateString("en-IN", { month: "short" }),
        tag: i === 0 ? "Today" : i === 1 ? "Tomorrow" : undefined,
      });
    }
    return arr;
  }, []);

  const [step, setStep] = useState<Step>(1);
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [activePeriod, setActivePeriod] = useState<"morning" | "afternoon" | "evening">("morning");

  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    email: "",
    service_id: preselectedService || "",
    service_name: "",
    requested_date: todayStr,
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
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    async function loadInitial() {
      const [srvData, aptData] = await Promise.all([
        clinicStore.getServices(),
        clinicStore.getAppointments(),
      ]);
      const active = srvData.filter((s) => s.is_active);
      setServices(active);
      setAppointments(aptData);
      setLoadingSlots(false);

      if (preselectedService) {
        const found = active.find(
          (s) => s.id === preselectedService || s.slug === preselectedService
        );
        if (found) {
          setFormData((prev) => ({
            ...prev,
            service_id: found.id,
            service_name: found.title_en,
          }));
        }
      } else if (active.length > 0) {
        setFormData((prev) => ({
          ...prev,
          service_id: prev.service_id || active[0].id,
          service_name: prev.service_name || active[0].title_en,
        }));
      }
    }
    loadInitial();
  }, [preselectedService]);

  const selectedService = useMemo(
    () => services.find((s) => s.id === formData.service_id) || null,
    [services, formData.service_id]
  );

  // Compute live slot availability for selected date
  const slotGroups = useMemo(() => {
    const allSlots = getTimeSlotsForDate(formData.requested_date);
    const now = new Date();
    const isToday = formData.requested_date === todayStr;
    const nowMinutes = now.getHours() * 60 + now.getMinutes() + 15; // 15-min buffer

    const enriched = allSlots.map((slot) => {
      const booked = appointments.filter(
        (a) =>
          a.requested_date === formData.requested_date &&
          a.requested_time_slot === slot.label &&
          a.status !== "cancelled"
      ).length;
      const isPast = isToday && slot.startMinutes <= nowMinutes;
      const remaining = Math.max(0, MAX_SLOT_CAPACITY - booked);
      const isFull = remaining === 0;
      return {
        ...slot,
        booked,
        remaining,
        isPast,
        isFull,
        disabled: isPast || isFull,
      };
    });

    return {
      morning: enriched.filter((s) => s.period === "morning"),
      afternoon: enriched.filter((s) => s.period === "afternoon"),
      evening: enriched.filter((s) => s.period === "evening"),
    };
  }, [formData.requested_date, appointments, todayStr]);

  // Auto-switch period tab if current period has no available slots for today
  useEffect(() => {
    if (formData.requested_date === todayStr) {
      const currentHasOpen = slotGroups[activePeriod].some((s) => !s.disabled);
      if (!currentHasOpen) {
        if (slotGroups.afternoon.some((s) => !s.disabled)) setActivePeriod("afternoon");
        else if (slotGroups.evening.some((s) => !s.disabled)) setActivePeriod("evening");
      }
    }
  }, [formData.requested_date, todayStr, slotGroups, activePeriod]);

  const selectDate = (dateStr: string) => {
    setFormData((prev) => ({
      ...prev,
      requested_date: dateStr,
      requested_time_slot: "",
    }));
    setErrors((prev) => ({ ...prev, requested_date: "", requested_time_slot: "" }));
  };

  const goToStep2 = () => {
    if (!formData.service_id) {
      setErrors({ service_id: "Please select a consultation or therapy to continue." });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const goToStep3 = () => {
    const stepErrors: Record<string, string> = {};
    if (!formData.requested_date) stepErrors.requested_date = "Please choose a preferred date.";
    if (!formData.requested_time_slot) stepErrors.requested_time_slot = "Please choose an available time slot.";
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep(3);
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
        online_platform:
          formData.consultation_mode === "online_video"
            ? formData.online_platform
            : undefined,
        non_sensitive_message: formData.non_sensitive_message,
        consent_obtained: formData.consent_obtained,
      });

      if (!res.success) {
        setServerError(
          res.error || "This appointment slot is currently full. Please choose another time."
        );
      } else if (res.appointment) {
        setConfirmedBooking(res.appointment);
        setAppointments((prev) => [res.appointment!, ...prev]);
      }
    } catch {
      setServerError(
        "An error occurred while reserving your slot. Please try again or call the clinic directly."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyRef = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const modeSummary =
    formData.consultation_mode === "online_video"
      ? `Online Video (${formData.online_platform})`
      : "In-Clinic Visit (Nellore)";

  const quickWhatsAppBookingUrl = buildWhatsAppLink(
    CLINIC_WHATSAPP,
    `Namaste Dr. Khaja Mastan, I would like to book a consultation at Sree Sanjeevani Ayurveda Vaidyasala, Nellore.\nMode: ${modeSummary}\nName: ${formData.patient_name || "[My Name]"}\nPhone: ${formData.phone || "[My Phone]"}\nConsultation: ${formData.service_name || "Ayurvedic Consultation"}\nDate: ${formData.requested_date ? formatDate(formData.requested_date) : "[Preferred Date]"}\nTime: ${formData.requested_time_slot || "[Preferred Time]"}`
  );

  // ---------------- CONFIRMATION SLIP ----------------
  if (confirmedBooking) {
    const confirmedModeText =
      confirmedBooking.consultation_mode === "online_video"
        ? `Online Video (${confirmedBooking.online_platform || "Google Meet"})`
        : "In-Clinic Visit (Nellore)";

    const whatsappEnquiry = buildWhatsAppLink(
      CLINIC_WHATSAPP,
      `Namaste Dr. Khaja Mastan, I have booked an appointment at Sree Sanjeevani Ayurveda Vaidyasala.\nReference: ${confirmedBooking.reference_no}\nMode: ${confirmedModeText}\nPatient: ${confirmedBooking.patient_name}\nDate: ${formatDate(confirmedBooking.requested_date)}\nSlot: ${confirmedBooking.requested_time_slot}\nService: ${confirmedBooking.service_name}`
    );

    const calendarUrl = buildGoogleCalendarLink({
      title: `Ayurveda Consultation — ${confirmedBooking.service_name}`,
      dateString: confirmedBooking.requested_date,
      timeSlot: confirmedBooking.requested_time_slot,
      details: `Booking Reference: ${confirmedBooking.reference_no}\nPatient: ${confirmedBooking.patient_name}\nMode: ${confirmedModeText}\nClinic Phone: ${CLINIC_PHONE}\nPlease call ahead to confirm doctor availability.`,
      location:
        confirmedBooking.consultation_mode === "online_video"
          ? `${confirmedBooking.online_platform || "Google Meet"} (link shared via WhatsApp)`
          : CLINIC_ADDRESS,
    });

    return (
      <div className="max-w-2xl mx-auto p-6 sm:p-8 bg-white rounded-card border border-ivory-300 shadow-card print:m-0 print:p-0 print:border-none print:shadow-none">
        <div className="text-center space-y-2.5 pb-6 border-b border-ivory-200">
          <div className="w-14 h-14 rounded-full bg-forest-50 text-forest-900 mx-auto flex items-center justify-center border border-forest-300">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-forest-900 bg-forest-50 px-3.5 py-1 rounded-full border border-forest-200 inline-block">
            {t.appointment.successTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold font-heading text-ink-heading">
            Appointment Slot Reserved
          </h2>
          <p className="text-sm text-ink-body max-w-md mx-auto">
            Please keep your booking reference handy. Confirm via WhatsApp or call {CLINIC_PHONE} ahead of your visit.
          </p>
        </div>

        {/* Summary Card */}
        <div className="my-6 p-5 sm:p-6 rounded-2xl bg-ivory-100 border border-ivory-300 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-ivory-300">
            <span className="text-xs text-ink-body font-semibold uppercase tracking-wider">
              {t.appointment.bookingRef}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold font-mono text-forest-900 bg-white px-3 py-1 rounded-lg border border-ivory-300">
                {confirmedBooking.reference_no}
              </span>
              <button
                type="button"
                onClick={() => handleCopyRef(confirmedBooking.reference_no)}
                className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-ivory-300 hover:bg-ivory-200 text-xs font-semibold text-ink-heading transition-colors"
                title="Copy booking reference"
              >
                {copiedRef ? <Check className="w-3.5 h-3.5 text-forest-900" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRef ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-ink-body block text-xs">Patient Name</span>
              <span className="font-semibold text-ink-heading">{confirmedBooking.patient_name}</span>
            </div>
            <div>
              <span className="text-ink-body block text-xs">Mobile Number</span>
              <span className="font-semibold text-ink-heading">{confirmedBooking.phone}</span>
            </div>
            <div>
              <span className="text-ink-body block text-xs">Consultation / Therapy</span>
              <span className="font-semibold text-ink-heading">{confirmedBooking.service_name}</span>
            </div>
            <div>
              <span className="text-ink-body block text-xs">Date &amp; Time Slot</span>
              <span className="font-semibold text-forest-900">
                {formatDate(confirmedBooking.requested_date)} · {confirmedBooking.requested_time_slot}
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-ink-body block text-xs">Mode</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink-heading mt-0.5">
                {confirmedBooking.consultation_mode === "online_video" ? (
                  <>
                    <Video className="w-4 h-4 text-turmeric-600" />
                    <span>{confirmedModeText} — Meeting link shared upon confirmation</span>
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 text-forest-900" />
                    <span>In-Clinic Visit · James Garden, Nellore</span>
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-ivory-300 text-xs text-ink-body space-y-1">
            <div><strong>Hospital:</strong> Sree Sanjeevani Ayurveda Vaidyasala (Dr. Khaja Mastan, B.A.M.S.)</div>
            <div><strong>Address:</strong> {CLINIC_ADDRESS}</div>
            <div><strong>Note:</strong> On-site parking available · Cash payments accepted.</div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 no-print">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-semibold text-sm shadow-turmeric"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </a>
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm"
            >
              <Calendar className="w-4 h-4 text-turmeric-400" />
              <span>Add to Google Calendar</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white hover:bg-ivory-100 text-ink-heading font-semibold text-sm border border-ivory-300 transition-colors"
            >
              <Printer className="w-4 h-4 text-forest-900" />
              <span>Print / Save Slip</span>
            </button>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white hover:bg-ivory-100 text-ink-heading font-semibold text-sm border border-ivory-300 transition-colors"
            >
              <Navigation className="w-4 h-4 text-forest-900" />
              <span>Clinic Directions</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmedBooking(null);
              setStep(1);
              setFormData((prev) => ({
                ...prev,
                patient_name: "",
                phone: "",
                email: "",
                requested_date: todayStr,
                requested_time_slot: "",
                non_sensitive_message: "",
                consent_obtained: false,
              }));
            }}
            className="w-full py-2.5 text-center text-sm text-forest-900 hover:underline font-semibold"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  // ---------------- 3-STEP WIZARD ----------------
  const steps: { num: Step; label: string }[] = [
    { num: 1, label: "Service & Mode" },
    { num: 2, label: "Date & Slot" },
    { num: 3, label: "Your Details" },
  ];

  const periodTabs: { id: "morning" | "afternoon" | "evening"; label: string; sub: string; icon: React.ElementType }[] = [
    { id: "morning", label: "Morning", sub: "9 AM – 1 PM", icon: Sun },
    { id: "afternoon", label: "Afternoon", sub: "1 PM – 5 PM", icon: Sunset },
    { id: "evening", label: "Evening", sub: "5 PM – 10+ PM", icon: Moon },
  ];

  return (
    <div id="appointment-form" className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left: Wizard Form */}
      <div className="lg:col-span-8 bg-white rounded-card p-5 sm:p-8 border border-ivory-300 shadow-card">
        {/* Stepper */}
        <div className="flex items-center justify-between gap-2 pb-6 mb-6 border-b border-ivory-200">
          {steps.map((s, idx) => {
            const done = step > s.num;
            const current = step === s.num;
            return (
              <React.Fragment key={s.num}>
                <button
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  disabled={s.num > step}
                  className={`flex items-center gap-2 text-left transition-colors ${
                    s.num < step ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border transition-colors ${
                      done
                        ? "bg-forest-900 text-white border-forest-900"
                        : current
                        ? "bg-turmeric-500 text-forest-950 border-turmeric-600"
                        : "bg-ivory-100 text-ink-body border-ivory-300"
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : s.num}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-semibold hidden sm:inline ${
                      current ? "text-ink-heading" : done ? "text-forest-900" : "text-ink-body/70"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 rounded-full ${
                      step > s.num ? "bg-forest-900" : "bg-ivory-300"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {serverError && (
          <div className="mb-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>{serverError}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* STEP 1: Mode & Service */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-heading font-semibold text-ink-heading">
                  1. Choose Consultation Mode &amp; Therapy
                </h2>
                <p className="text-sm text-ink-body mt-1">
                  Select an in-clinic visit in Nellore or an online video consultation.
                </p>
              </div>

              {/* Mode toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, consultation_mode: "in_clinic" })}
                  className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-all ${
                    formData.consultation_mode === "in_clinic"
                      ? "bg-forest-50 border-forest-900 ring-2 ring-forest-900/15"
                      : "bg-ivory-100/50 border-ivory-300 hover:border-forest-400"
                  }`}
                >
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-forest-900" />
                  <div>
                    <div className="text-sm font-semibold text-ink-heading">In-Clinic Visit</div>
                    <div className="text-xs text-ink-body mt-0.5">
                      James Garden, Nellore · Nadi Pariksha &amp; Therapies
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, consultation_mode: "online_video" })}
                  className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-all ${
                    formData.consultation_mode === "online_video"
                      ? "bg-turmeric-50 border-turmeric-600 ring-2 ring-turmeric-500/20"
                      : "bg-ivory-100/50 border-ivory-300 hover:border-turmeric-500"
                  }`}
                >
                  <Video className="w-5 h-5 shrink-0 mt-0.5 text-turmeric-700" />
                  <div>
                    <div className="text-sm font-semibold text-ink-heading">Online Video Consult</div>
                    <div className="text-xs text-ink-body mt-0.5">
                      Google Meet / Zoom · Prakriti &amp; Diet Guidance
                    </div>
                  </div>
                </button>
              </div>

              {formData.consultation_mode === "online_video" && (
                <div className="p-4 rounded-2xl bg-turmeric-50/70 border border-turmeric-300 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-ink-heading">
                    Preferred Video Platform:
                  </span>
                  <div className="flex items-center gap-2">
                    {(["Google Meet", "Zoom"] as OnlinePlatform[]).map((platform) => (
                      <button
                        key={platform}
                        type="button"
                        onClick={() => setFormData({ ...formData, online_platform: platform })}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                          formData.online_platform === platform
                            ? "bg-forest-900 text-white border-forest-900"
                            : "bg-white text-ink-heading border-ivory-300 hover:border-forest-500"
                        }`}
                      >
                        {platform}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Service cards */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-2.5">
                  Select Consultation / Therapy *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                  {services.map((s) => {
                    const active = formData.service_id === s.id;
                    const title = language === "te" && s.title_te ? s.title_te : s.title_en;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            service_id: s.id,
                            service_name: s.title_en,
                          }));
                          setErrors({});
                        }}
                        className={`text-left p-3.5 rounded-2xl border transition-all ${
                          active
                            ? "bg-forest-50 border-forest-900 ring-2 ring-forest-900/15"
                            : "bg-white border-ivory-300 hover:border-forest-400"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold text-ink-heading leading-snug">
                            {title}
                          </span>
                          {active && (
                            <CheckCircle2 className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-xs text-ink-body">
                          <span>{s.category}</span>
                          <span className="font-semibold text-forest-900">
                            ~{s.duration_mins} min · {formatCurrency(s.price_starting)}+
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.service_id && (
                  <p className="text-xs text-rose-600 mt-1.5">{errors.service_id}</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={goToStep2}
                  className="btn-lift inline-flex items-center gap-2 px-7 py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald"
                >
                  <span>Choose Date &amp; Time</span>
                  <ArrowRight className="w-4 h-4 text-turmeric-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Date & Live Slot Picker */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-heading font-semibold text-ink-heading">
                  2. Pick Date &amp; Live Available Slot
                </h2>
                <p className="text-sm text-ink-body mt-1">
                  OPD Hours: Mon–Sat 9:00 AM–10:00 PM · Sun 9:00 AM–10:30 PM.
                </p>
              </div>

              {/* 7-Day Quick Date Strip */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-2">
                  Quick Select (Next 7 Days)
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {quickDates.map((d) => {
                    const selected = formData.requested_date === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => selectDate(d.value)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          selected
                            ? "bg-forest-900 text-white border-forest-900 shadow-sm"
                            : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-forest-500"
                        }`}
                      >
                        <div className={`text-[10px] font-semibold uppercase ${selected ? "text-turmeric-300" : "text-ink-body"}`}>
                          {d.tag || d.dayShort}
                        </div>
                        <div className="text-lg font-bold leading-tight">{d.dayNum}</div>
                        <div className={`text-[10px] ${selected ? "text-ivory-200" : "text-ink-body"}`}>
                          {d.monthShort}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-ink-body font-medium">Or choose another date:</span>
                  <input
                    type="date"
                    min={todayStr}
                    value={formData.requested_date}
                    onChange={(e) => selectDate(e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-ivory-300 bg-ivory-100/50 text-xs font-medium text-ink-heading focus:ring-2 focus:ring-forest-500"
                  />
                </div>
                {errors.requested_date && (
                  <p className="text-xs text-rose-600 mt-1">{errors.requested_date}</p>
                )}
              </div>

              {/* Period Tabs */}
              <div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {periodTabs.map((tab) => {
                    const Icon = tab.icon;
                    const openCount = slotGroups[tab.id].filter((s) => !s.disabled).length;
                    const active = activePeriod === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActivePeriod(tab.id)}
                        className={`p-2.5 sm:p-3 rounded-xl border text-center transition-all ${
                          active
                            ? "bg-turmeric-50 border-turmeric-500 ring-1 ring-turmeric-400/50"
                            : "bg-white border-ivory-300 hover:bg-ivory-100"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-ink-heading">
                          <Icon className="w-4 h-4 text-turmeric-600" />
                          <span>{tab.label}</span>
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-ink-body mt-0.5">
                          {openCount} open · {tab.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Slot Grid */}
                {loadingSlots ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className="h-14 rounded-xl bg-ivory-200 animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {slotGroups[activePeriod].map((slot) => {
                      const selected = formData.requested_time_slot === slot.label;
                      return (
                        <button
                          key={slot.label}
                          type="button"
                          disabled={slot.disabled}
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              requested_time_slot: slot.label,
                            }));
                            setErrors((prev) => ({ ...prev, requested_time_slot: "" }));
                          }}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            slot.disabled
                              ? "bg-ivory-100 border-ivory-200 text-ink-body/40 cursor-not-allowed line-through"
                              : selected
                              ? "bg-forest-900 border-forest-900 text-white shadow-sm"
                              : "bg-white border-ivory-300 text-ink-heading hover:border-forest-500 hover:bg-forest-50/40"
                          }`}
                        >
                          <div className="text-xs font-semibold">{slot.label}</div>
                          <div
                            className={`text-[10px] mt-0.5 font-medium ${
                              slot.disabled
                                ? "text-ink-body/50 no-underline"
                                : selected
                                ? "text-turmeric-300"
                                : slot.remaining === 1
                                ? "text-terracotta-600"
                                : "text-forest-700"
                            }`}
                          >
                            {slot.isPast
                              ? "Passed"
                              : slot.isFull
                              ? "Full"
                              : slot.remaining === 1
                              ? "1 spot left"
                              : "Available"}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
                {errors.requested_time_slot && (
                  <p className="text-xs text-rose-600 mt-2">{errors.requested_time_slot}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-ivory-300 text-sm font-semibold text-ink-heading hover:bg-ivory-100"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={goToStep3}
                  className="btn-lift inline-flex items-center gap-2 px-7 py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald"
                >
                  <span>Enter Patient Details</span>
                  <ArrowRight className="w-4 h-4 text-turmeric-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Details & Submit */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-heading font-semibold text-ink-heading">
                  3. Patient Details &amp; Confirmation
                </h2>
                <p className="text-sm text-ink-body mt-1">
                  Enter your contact details to receive your instant booking reference.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-forest-900" />
                  <span>Patient Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. K. Venkata Raman"
                  value={formData.patient_name}
                  onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-ink-heading focus:ring-2 focus:ring-forest-500 ${
                    errors.patient_name ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/40"
                  }`}
                />
                {errors.patient_name && (
                  <p className="text-xs text-rose-600 mt-1">{errors.patient_name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-forest-900" />
                    <span>Mobile Number *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9848012345"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-ink-heading focus:ring-2 focus:ring-forest-500 ${
                      errors.phone ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/40"
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-forest-900" />
                    <span>Email (Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. patient@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-ink-heading focus:ring-2 focus:ring-forest-500 ${
                      errors.email ? "border-rose-400 bg-rose-50/30" : "border-ivory-300 bg-ivory-100/40"
                    }`}
                  />
                  {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-heading mb-1.5">
                  Brief Non-Sensitive Note (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Knee joint stiffness, spondylitis, or general consultation. Please do NOT share confidential lab reports here."
                  value={formData.non_sensitive_message}
                  onChange={(e) =>
                    setFormData({ ...formData, non_sensitive_message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-ivory-300 bg-ivory-100/40 text-sm text-ink-heading focus:ring-2 focus:ring-forest-500"
                />
              </div>

              <div className="p-4 rounded-2xl bg-ivory-100 border border-ivory-300">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.consent_obtained}
                    onChange={(e) =>
                      setFormData({ ...formData, consent_obtained: e.target.checked })
                    }
                    className="mt-1 w-4 h-4 rounded text-forest-900 focus:ring-forest-500 border-ivory-300 cursor-pointer"
                  />
                  <span className="text-xs text-ink-heading leading-relaxed">
                    I agree to the clinic privacy policy and confirm this consultation request. Medical history and reports will be reviewed in person with Dr. Khaja Mastan.
                  </span>
                </label>
                {errors.consent_obtained && (
                  <p className="text-xs text-rose-600 mt-1 pl-7">{errors.consent_obtained}</p>
                )}
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-ivory-300 text-sm font-semibold text-ink-heading hover:bg-ivory-100"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-lift flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-turmeric-500 hover:bg-terracotta-500 text-forest-950 hover:text-white font-semibold text-sm shadow-turmeric disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Reserving Slot...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Appointment Request</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Right: Sticky Live Booking Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
        <div className="bg-white rounded-card p-6 border border-ivory-300 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-ivory-200">
            <Sparkles className="w-4 h-4 text-turmeric-600" />
            <h3 className="text-lg font-heading font-semibold text-ink-heading">
              Booking Summary
            </h3>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-start justify-between gap-2">
              <span className="text-ink-body text-xs">Mode</span>
              <span className="font-semibold text-ink-heading text-right text-xs">
                {modeSummary}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-ink-body text-xs">Treatment</span>
              <span className="font-semibold text-ink-heading text-right text-xs max-w-[65%]">
                {selectedService ? selectedService.title_en : "Not selected yet"}
              </span>
            </div>
            {selectedService && (
              <div className="flex items-start justify-between gap-2">
                <span className="text-ink-body text-xs">Duration / Est.</span>
                <span className="font-semibold text-forest-900 text-right text-xs">
                  ~{selectedService.duration_mins} min · {formatCurrency(selectedService.price_starting)}+
                </span>
              </div>
            )}
            <div className="flex items-start justify-between gap-2">
              <span className="text-ink-body text-xs">Date</span>
              <span className="font-semibold text-ink-heading text-right text-xs">
                {formData.requested_date ? formatDate(formData.requested_date) : "—"}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-ink-body text-xs">Time Slot</span>
              <span className="font-semibold text-forest-900 text-right text-xs">
                {formData.requested_time_slot || "Select in Step 2"}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-ivory-200 space-y-2 text-xs text-ink-body">
            <div className="flex items-start gap-2">
              <Car className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
              <span>On-site customer parking · Cash payments accepted.</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
              <span>
                {isSupabaseConfigured
                  ? "Connected to clinic database."
                  : "Call ahead to confirm doctor availability."}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-ivory-200 space-y-2">
            <a
              href={quickWhatsAppBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-turmeric-400" />
              <span>Book via WhatsApp Instead</span>
            </a>
            <a
              href={`tel:${CLINIC_PHONE.replace(/\s+/g, "")}`}
              className="w-full py-2.5 px-4 rounded-full bg-ivory-100 hover:bg-ivory-200 text-ink-heading font-semibold text-xs border border-ivory-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-forest-900" />
              <span>Call {CLINIC_PHONE}</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
