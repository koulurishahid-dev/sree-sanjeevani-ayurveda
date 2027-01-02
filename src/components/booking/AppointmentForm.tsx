"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import BrassLampSuccess from "@/components/booking/BrassLampSuccess";
import {
  Calendar,
  Phone,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Copy,
  Check,
  Navigation,
  Sun,
  Sunset,
  Moon,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Stethoscope,
  Sparkles,
  Video,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  AppointmentKind,
  AppointmentRequest,
  ClinicHoliday,
  ClinicOpeningHours,
  OnlinePlatform,
  ProblemChip,
} from "@/lib/types";
import { initialServices } from "@/data/servicesData";
import { clinicStore } from "@/lib/store";
import {
  formatDate,
  getKolkataNow,
  getTimeSlotsForDate,
  buildWhatsAppLink,
  buildGoogleCalendarLink,
} from "@/lib/utils";
import { appointmentBookingSchema } from "@/lib/validation";

const CLINIC_PHONE = "+91 70756 49399";
const CLINIC_PHONE_LINK = "tel:+917075649399";
const CLINIC_WHATSAPP = "917075649399";
const CLINIC_ADDRESS =
  "Door No. 15/02/12, Beside Navata Transport, Opposite Ward Sachivalayam, Near Atmakur Bus Stand, James Garden, Ramamurthy Nagar, Nellore, AP 524001";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurveda+Vaidyalayam+Beside+Navata+Transport+James+Garden+Nellore";
const PROFILE_KEY = "ssav_returning_patient_v1";

const PROBLEM_CHIPS: { value: ProblemChip; en: string; te: string }[] = [
  { value: "Back pain", en: "Back pain", te: "నడుము నొప్పి" },
  { value: "Knee pain", en: "Knee pain", te: "మోకాలి నొప్పి" },
  { value: "Neck stiffness", en: "Neck stiffness", te: "మెడ నొప్పి" },
  { value: "Stress/Sleep", en: "Stress / Sleep", te: "ఒత్తిడి / నిద్ర" },
  { value: "Other", en: "Other", te: "ఇతర సమస్య" },
];

export default function AppointmentForm() {
  const { language, setLanguage } = useLanguage();
  const isTe = language === "te";
  const prefersReduced = useReducedMotion();
  const searchParams = useSearchParams();
  const preselectedServiceParam = searchParams.get("service");

  const { dateStr: todayStr, tomorrowDateStr: tomorrowStr } = useMemo(() => getKolkataNow(), []);

  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [openingHours, setOpeningHours] = useState<ClinicOpeningHours[]>([]);
  const [holidays, setHolidays] = useState<ClinicHoliday[]>([]);
  const [ready, setReady] = useState(false);

  const [appointmentKind, setAppointmentKind] = useState<AppointmentKind>(
    preselectedServiceParam ? "treatment" : "doctor_op"
  );
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    preselectedServiceParam || initialServices[0]?.slug || ""
  );
  const [onlinePlatform, setOnlinePlatform] = useState<OnlinePlatform>("Google Meet");

  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [problemChip, setProblemChip] = useState<ProblemChip | undefined>(undefined);
  const [honeypot, setHoneypot] = useState("");
  const [returningPrefilled, setReturningPrefilled] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<AppointmentRequest | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const loadData = useCallback(async () => {
    const [apts, hrs, hols] = await Promise.all([
      clinicStore.getAppointments(),
      clinicStore.getOpeningHours(),
      clinicStore.getHolidays(),
    ]);
    setAppointments(apts);
    setOpeningHours(hrs);
    setHolidays(hols);
    setReady(true);
  }, []);

  useEffect(() => {
    loadData();

    // Prefill returning patient details from this phone/browser
    try {
      const saved = window.localStorage.getItem(PROFILE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name && parsed?.phone) {
          setPatientName(parsed.name);
          setPhone(parsed.phone);
          setReturningPrefilled(true);
        }
      }
    } catch {
      // ignore
    }

    // Real-time sync when staff or another tab updates slots
    const onStorage = () => loadData();
    window.addEventListener("storage", onStorage);
    window.addEventListener("ssav_booking_sync", onStorage);
    let ch: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      ch = new BroadcastChannel("ssav_booking_sync");
      ch.onmessage = () => loadData();
    }
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("ssav_booking_sync", onStorage);
      ch?.close();
    };
  }, [loadData]);

  const holidayForDate = useMemo(
    () => holidays.find((h) => h.holiday_date === selectedDate) || null,
    [holidays, selectedDate]
  );

  // Compute ONLY free slots grouped by Morning / Afternoon / Evening
  const freeSlotGroups = useMemo(() => {
    if (holidayForDate) {
      return { morning: [], afternoon: [], evening: [], allFree: [] as string[] };
    }
    const [y, m, d] = selectedDate.split("-").map(Number);
    const dow = y && m && d ? new Date(y, m - 1, d).getDay() : 1;
    const schedule = openingHours.find((h) => h.day_of_week === dow) || null;
    const allSlots = getTimeSlotsForDate(selectedDate, schedule);

    const { minutesSinceMidnight } = getKolkataNow();
    const isToday = selectedDate === todayStr;
    const nowMin = minutesSinceMidnight + 10;

    const free = allSlots.filter((slot) => {
      if (isToday && slot.startMinutes <= nowMin) return false;
      const taken = appointments.some(
        (a) =>
          a.requested_date === selectedDate &&
          a.requested_time_slot === slot.label &&
          a.status !== "cancelled"
      );
      return !taken;
    });

    return {
      morning: free.filter((s) => s.period === "morning"),
      afternoon: free.filter((s) => s.period === "afternoon"),
      evening: free.filter((s) => s.period === "evening"),
      allFree: free.map((s) => s.label),
    };
  }, [selectedDate, appointments, openingHours, holidayForDate, todayStr]);

  // Preselect earliest free slot automatically whenever date/availability changes
  useEffect(() => {
    if (!ready) return;
    if (freeSlotGroups.allFree.length === 0) {
      setSelectedSlot("");
    } else if (!selectedSlot || !freeSlotGroups.allFree.includes(selectedSlot)) {
      setSelectedSlot(freeSlotGroups.allFree[0]);
    }
  }, [ready, freeSlotGroups.allFree, selectedSlot]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    if (honeypot.trim().length > 0) {
      setErrorMsg("Unable to process request.");
      return;
    }

    const activeTreatment = initialServices.find(
      (s) => s.slug === selectedTreatment || s.id === selectedTreatment
    );
    const kindLabel =
      appointmentKind === "video_call"
        ? `Video Call (${onlinePlatform})`
        : appointmentKind === "treatment"
        ? activeTreatment?.title_en || "Panchakarma / Treatment"
        : "Doctor OP Consultation";

    const payload = {
      patient_name: patientName.trim(),
      phone: phone.trim(),
      requested_date: selectedDate,
      requested_time_slot: selectedSlot,
      service_id:
        appointmentKind === "treatment"
          ? activeTreatment?.id || selectedTreatment || "treatment"
          : appointmentKind === "video_call"
          ? "video-consultation"
          : "doctor-op",
      service_name: kindLabel,
      problem_chip: problemChip,
      consultation_mode: appointmentKind === "video_call" ? ("online_video" as const) : ("in_clinic" as const),
      appointment_kind: appointmentKind,
      online_platform: appointmentKind === "video_call" ? onlinePlatform : undefined,
      source: "online" as const,
      honeypot,
      consent_obtained: true,
    };

    const parsed = appointmentBookingSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        if (err.path[0]) errs[err.path[0].toString()] = err.message;
      });
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const res = await clinicStore.createAppointment(payload);
      if (!res.success || !res.appointment) {
        setErrorMsg(
          res.error ||
            (isTe
              ? "ఈ సమయం ఇప్పుడే బుక్ చేయబడింది. దయచేసి వేరే సమయం ఎంచుకోండి."
              : "This slot was just booked. Please pick another free slot.")
        );
        await loadData();
      } else {
        // Save returning patient profile locally
        try {
          window.localStorage.setItem(
            PROFILE_KEY,
            JSON.stringify({ name: patientName.trim(), phone: phone.trim() })
          );
        } catch {
          // ignore
        }
        setConfirmed(res.appointment);
        await loadData();
      }
    } catch {
      setErrorMsg(
        isTe
          ? "సమస్య ఎదురైంది. దయచేసి మాకు కాల్ చేయండి."
          : "Could not complete booking. Please call the clinic directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const fallbackWhatsAppUrl = buildWhatsAppLink(
    CLINIC_WHATSAPP,
    isTe
      ? "నమస్కారం, శ్రీ సంజీవని ఆయుర్వేదలో అపాయింట్‌మెంట్ గురించి తెలుసుకోవాలనుకుంటున్నాను."
      : "Namaste, I would like to book an appointment at Sree Sanjeevani Ayurveda, Nellore."
  );

  // ---------------- CONFIRMATION SCREEN ----------------
  if (confirmed) {
    const managePath = confirmed.manage_token
      ? `/book/manage/${confirmed.manage_token}`
      : null;

    const calendarUrl = buildGoogleCalendarLink({
      title: `Sree Sanjeevani Ayurveda — ${confirmed.service_name || "Consultation"}`,
      dateString: confirmed.requested_date,
      timeSlot: confirmed.requested_time_slot,
      details: `Booking ID: ${confirmed.reference_no}\nPatient: ${confirmed.patient_name}\nPhone: ${CLINIC_PHONE}`,
      location: CLINIC_ADDRESS,
    });

    return (
      <div className="max-w-xl mx-auto bg-white rounded-card border border-ivory-300 shadow-card p-5 sm:p-8 space-y-5">
        <div className="text-center space-y-2 pb-4 border-b border-ivory-200">
          <BrassLampSuccess />
          <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-ink-heading">
            {isTe ? "అపాయింట్‌మెంట్ నిర్ధారించబడింది!" : "Booking Confirmed!"}
          </h2>
          <p className="text-sm text-ink-body">
            {isTe
              ? "మీ సమయం మా క్లినిక్ డ్యాష్‌బోర్డ్‌లో వెంటనే నమోదు చేయబడింది."
              : "Your slot is instantly blocked and sent to our clinic dashboard."}
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-ivory-100 border border-ivory-300 space-y-3.5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-ivory-300">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-body">
              {isTe ? "బుకింగ్ ఐడి" : "Booking ID"}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-sm sm:text-base text-forest-900 bg-white px-3 py-1 rounded-lg border border-ivory-300">
                {confirmed.reference_no}
              </span>
              <button
                type="button"
                onClick={() => copyRef(confirmed.reference_no)}
                className="min-h-[36px] px-2.5 rounded-lg bg-white border border-ivory-300 hover:bg-ivory-200 text-xs font-semibold text-ink-heading inline-flex items-center gap-1"
              >
                {copiedRef ? <Check className="w-3.5 h-3.5 text-forest-900" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRef ? (isTe ? "కాపీ" : "Copied") : (isTe ? "కాపీ" : "Copy")}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-xs text-ink-body block">{isTe ? "తేదీ" : "Date"}</span>
              <span className="font-semibold text-ink-heading text-base">
                {formatDate(confirmed.requested_date)}
              </span>
            </div>
            <div>
              <span className="text-xs text-ink-body block">{isTe ? "సమయం" : "Time"}</span>
              <span className="font-semibold text-forest-900 text-base">
                {confirmed.requested_time_slot}
              </span>
            </div>
            <div>
              <span className="text-xs text-ink-body block">{isTe ? "పేరు" : "Patient"}</span>
              <span className="font-semibold text-ink-heading">{confirmed.patient_name}</span>
            </div>
            <div>
              <span className="text-xs text-ink-body block">{isTe ? "ఫోన్" : "Mobile"}</span>
              <span className="font-semibold text-ink-heading">{confirmed.phone}</span>
            </div>
            <div className="col-span-2">
              <span className="text-xs text-ink-body block">{isTe ? "అపాయింట్‌మెంట్ రకం" : "Appointment Type"}</span>
              <span className="inline-flex items-center gap-1.5 mt-0.5 px-3 py-0.5 rounded-full bg-turmeric-50 border border-turmeric-300 text-forest-950 font-semibold text-xs">
                {confirmed.service_name || "Doctor OP Consultation"}
              </span>
              {confirmed.consultation_mode === "online_video" && (
                <p className="text-xs text-ink-body mt-1">
                  {isTe
                    ? `${confirmed.online_platform || "Google Meet"} లింక్ మా సిబ్బంది ద్వారా పంపబడుతుంది.`
                    : `Your ${confirmed.online_platform || "Google Meet"} link will be shared by clinic staff before the slot.`}
                </p>
              )}
            </div>
            {confirmed.problem_chip && (
              <div className="col-span-2">
                <span className="text-xs text-ink-body block">{isTe ? "సమస్య" : "Health Concern"}</span>
                <span className="inline-block mt-0.5 px-3 py-0.5 rounded-full bg-forest-50 border border-forest-200 text-forest-900 font-semibold text-xs">
                  {confirmed.problem_chip}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald transition-colors"
          >
            <Calendar className="w-4 h-4 text-turmeric-400" />
            <span>{isTe ? "క్యాలెండర్‌లో చేర్చండి" : "Add to Calendar"}</span>
          </a>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-semibold text-sm shadow-turmeric transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>{isTe ? "గూగుల్ మ్యాప్స్" : "Open Map"}</span>
          </a>
        </div>

        {managePath && (
          <Link
            href={managePath}
            className="min-h-[48px] w-full flex items-center justify-center gap-2 rounded-full bg-ivory-100 hover:bg-ivory-200 text-forest-900 border border-ivory-300 font-semibold text-sm transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>
              {isTe ? "తేదీ మార్చండి లేదా రద్దు చేయండి" : "Reschedule or Cancel Booking"}
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </Link>
        )}

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-ivory-200">
          <a
            href={CLINIC_PHONE_LINK}
            className="min-h-[48px] flex items-center justify-center gap-2 rounded-full border border-ivory-300 text-ink-heading font-semibold text-sm hover:bg-ivory-100"
          >
            <Phone className="w-4 h-4 text-forest-900" />
            <span>{isTe ? "కాల్" : "Call"}</span>
          </a>
          <a
            href={fallbackWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex items-center justify-center gap-2 rounded-full border border-ivory-300 text-ink-heading font-semibold text-sm hover:bg-ivory-100"
          >
            <MessageCircle className="w-4 h-4 text-forest-900" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmed(null);
            setProblemChip(undefined);
            setSelectedSlot("");
          }}
          className="w-full py-2 text-center text-sm font-semibold text-forest-900 hover:underline"
        >
          {isTe ? "మరో అపాయింట్‌మెంట్ బుక్ చేయండి" : "Book Another Slot"}
        </button>
      </div>
    );
  }

  // ---------------- ONE-SCREEN MOBILE-FIRST FORM ----------------
  const renderSlotGroup = (
    label: string,
    Icon: React.ElementType,
    slots: { label: string }[]
  ) => {
    if (slots.length === 0) return null;
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-body">
          <Icon className="w-4 h-4 text-turmeric-600" />
          <span>{label}</span>
          <span className="text-forest-900">({slots.length})</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {slots.map((s) => {
            const active = selectedSlot === s.label;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setSelectedSlot(s.label);
                  setFieldErrors((prev) => ({ ...prev, requested_time_slot: "" }));
                }}
                className={`relative overflow-hidden min-h-[48px] px-2.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                  active
                    ? "text-forest-950 border-turmeric-600 shadow-sm"
                    : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-brass"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="selectedSlotGoldFill"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: prefersReduced ? 0 : 0.24, ease: "easeOut" }}
                    className="absolute inset-0 bg-turmeric-500"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{s.label.replace(" - ", "–")}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div className="bg-white rounded-card border border-ivory-300 shadow-card p-5 sm:p-7 space-y-6">
        {/* Language Toggle & Subtitle */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-ivory-200">
          <div className="text-sm font-semibold text-forest-900">
            {isTe ? "30 సెకన్లలో బుక్ చేయండి" : "Book in under 30 seconds"}
          </div>
          <div className="inline-flex rounded-full bg-ivory-100 border border-ivory-300 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-full transition-colors ${
                !isTe ? "bg-forest-900 text-white" : "text-ink-body"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("te")}
              className={`px-3 py-1 rounded-full transition-colors ${
                isTe ? "bg-forest-900 text-white" : "text-ink-body"
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-rose-900 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleConfirm} className="space-y-6">
          {/* 0. APPOINTMENT TYPE: Doctor OP | Treatment | Video Call */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-ink-heading">
              {isTe ? "అపాయింట్‌మెంట్ రకం ఎంచుకోండి" : "Select appointment type"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "doctor_op" as AppointmentKind, label: isTe ? "డాక్టర్ OP" : "Doctor OP", sub: isTe ? "క్లినిక్ సంప్రదింపు" : "In-clinic", Icon: Stethoscope },
                  { id: "treatment" as AppointmentKind, label: isTe ? "చికిత్స" : "Treatment", sub: isTe ? "పంచకర్మ / మసాజ్" : "Therapy", Icon: Sparkles },
                  { id: "video_call" as AppointmentKind, label: isTe ? "వీడియో కాల్" : "Video Call", sub: isTe ? "ఆన్‌లైన్" : "Online", Icon: Video },
                ]
              ).map((opt) => {
                const active = appointmentKind === opt.id;
                const Icon = opt.Icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAppointmentKind(opt.id)}
                    className={`min-h-[60px] p-2 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 transition-all ${
                      active
                        ? "bg-forest-900 text-white border-forest-900 shadow-sm ring-2 ring-turmeric-400/50"
                        : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-brass"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? "text-turmeric-400" : "text-forest-900"}`} />
                    <span className="text-xs sm:text-sm font-semibold leading-tight">{opt.label}</span>
                    <span className={`text-[10px] leading-tight ${active ? "text-ivory-200" : "text-ink-body"}`}>
                      {opt.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            {appointmentKind === "treatment" && (
              <div className="pt-1">
                <select
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  aria-label="Select treatment"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm font-medium text-ink-heading"
                >
                  {initialServices
                    .filter((s) => s.is_active)
                    .map((s) => (
                      <option key={s.id} value={s.slug}>
                        {isTe && s.title_te ? s.title_te : s.title_en}
                      </option>
                    ))}
                </select>
              </div>
            )}

            {appointmentKind === "video_call" && (
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-turmeric-50/70 border border-turmeric-300">
                <span className="text-xs font-semibold text-ink-heading">
                  {isTe ? "వీడియో ప్లాట్‌ఫారమ్:" : "Video platform:"}
                </span>
                <div className="flex items-center gap-2">
                  {(["Google Meet", "Zoom"] as OnlinePlatform[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setOnlinePlatform(p)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        onlinePlatform === p
                          ? "bg-forest-900 text-white border-forest-900"
                          : "bg-white text-ink-heading border-ivory-300"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-[11px] text-ink-body">
              {isTe
                ? "డాక్టర్ OP, చికిత్స మరియు వీడియో కాల్ — మూడింటికీ ఒకే ఖాళీ టైమ్ స్లాట్లు వర్తిస్తాయి."
                : "Doctor OP, Treatment, and Video Call all share the same live time slots to prevent double booking."}
            </p>
          </div>

          {/* 1. PICK A DAY */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-ink-heading">
              1. {isTe ? "రోజు ఎంచుకోండి" : "Pick a day"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedDate(todayStr)}
                className={`min-h-[48px] px-3 rounded-xl border text-sm font-semibold transition-all ${
                  selectedDate === todayStr
                    ? "bg-forest-900 text-white border-forest-900 shadow-sm"
                    : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-forest-500"
                }`}
              >
                {isTe ? "ఈరోజు" : "Today"}
              </button>
              <button
                type="button"
                onClick={() => setSelectedDate(tomorrowStr)}
                className={`min-h-[48px] px-3 rounded-xl border text-sm font-semibold transition-all ${
                  selectedDate === tomorrowStr
                    ? "bg-forest-900 text-white border-forest-900 shadow-sm"
                    : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-forest-500"
                }`}
              >
                {isTe ? "రేపు" : "Tomorrow"}
              </button>
              <label
                className={`min-h-[48px] px-2 rounded-xl border text-sm font-semibold flex items-center justify-center cursor-pointer transition-all ${
                  selectedDate !== todayStr && selectedDate !== tomorrowStr
                    ? "bg-forest-900 text-white border-forest-900"
                    : "bg-ivory-100/60 text-ink-heading border-ivory-300 hover:border-forest-500"
                }`}
              >
                <input
                  type="date"
                  min={todayStr}
                  value={selectedDate}
                  onChange={(e) => {
                    if (e.target.value) setSelectedDate(e.target.value);
                  }}
                  aria-label="Pick calendar date"
                  className="bg-transparent text-center w-full text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* 2. PICK A FREE TIME SLOT */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-sm font-semibold text-ink-heading">
                2. {isTe ? "ఖాళీ సమయం ఎంచుకోండి" : "Pick a free time"}
              </label>
              {selectedSlot && (
                <span className="text-xs font-semibold text-forest-900 bg-forest-50 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  {selectedSlot}
                </span>
              )}
            </div>

            {!ready ? (
              <div className="h-24 rounded-xl bg-ivory-200 animate-pulse" />
            ) : holidayForDate ? (
              <div className="p-4 rounded-xl bg-turmeric-50 border border-turmeric-300 text-sm text-ink-heading">
                <strong>{holidayForDate.title}</strong> —{" "}
                {isTe
                  ? "ఈ రోజు క్లినిక్ సెలవు. దయచేసి వేరే రోజు ఎంచుకోండి."
                  : "Clinic is closed on this date. Please pick another day."}
              </div>
            ) : freeSlotGroups.allFree.length === 0 ? (
              <div className="p-4 rounded-xl bg-ivory-100 border border-ivory-300 text-sm text-ink-body">
                {isTe
                  ? "ఈ రోజు ఖాళీ స్లాట్లు లేవు. దయచేసి రేపు ఎంచుకోండి."
                  : "No free slots left today. Please pick Tomorrow or another day."}
              </div>
            ) : (
              <div className="space-y-4">
                {renderSlotGroup(isTe ? "ఉదయం" : "Morning", Sun, freeSlotGroups.morning)}
                {renderSlotGroup(isTe ? "మధ్యాహ్నం" : "Afternoon", Sunset, freeSlotGroups.afternoon)}
                {renderSlotGroup(isTe ? "సాయంత్రం" : "Evening", Moon, freeSlotGroups.evening)}
              </div>
            )}
            {fieldErrors.requested_time_slot && (
              <p className="text-xs text-rose-600">{fieldErrors.requested_time_slot}</p>
            )}
          </div>

          {/* 3. NAME & 10-DIGIT MOBILE */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-sm font-semibold text-ink-heading">
                3. {isTe ? "మీ వివరాలు" : "Your details"}
              </label>
              {returningPrefilled && (
                <span className="text-xs font-medium text-forest-900 bg-forest-50 px-2.5 py-0.5 rounded-full border border-forest-200">
                  {isTe ? "స్వయంగా నింపబడింది" : "Prefilled"}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={isTe ? "పూర్తి పేరు *" : "Full name *"}
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setFieldErrors((prev) => ({ ...prev, patient_name: "" }));
                  }}
                  className={`w-full min-h-[50px] px-4 rounded-xl border text-base text-ink-heading focus:ring-2 focus:ring-forest-500 ${
                    fieldErrors.patient_name
                      ? "border-rose-400 bg-rose-50/40"
                      : "border-ivory-300 bg-ivory-100/40"
                  }`}
                />
                {fieldErrors.patient_name && (
                  <p className="text-xs text-rose-600 mt-1">{fieldErrors.patient_name}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder={isTe ? "10 అంకెల మొబైల్ *" : "10-digit mobile *"}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setFieldErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  className={`w-full min-h-[50px] px-4 rounded-xl border text-base text-ink-heading focus:ring-2 focus:ring-forest-500 ${
                    fieldErrors.phone
                      ? "border-rose-400 bg-rose-50/40"
                      : "border-ivory-300 bg-ivory-100/40"
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-rose-600 mt-1">{fieldErrors.phone}</p>
                )}
              </div>
            </div>

            {/* Optional Health Problem Tap Chips */}
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-ink-body">
                {isTe ? "సమస్య (ఐచ్ఛికం):" : "Health problem (optional):"}
              </span>
              <div className="flex flex-wrap gap-2">
                {PROBLEM_CHIPS.map((chip) => {
                  const active = problemChip === chip.value;
                  return (
                    <button
                      key={chip.value}
                      type="button"
                      onClick={() =>
                        setProblemChip(active ? undefined : chip.value)
                      }
                      className={`min-h-[40px] px-3.5 rounded-full border text-xs sm:text-sm font-medium transition-all ${
                        active
                          ? "bg-turmeric-500 text-forest-950 border-turmeric-600 font-semibold"
                          : "bg-white text-ink-heading border-ivory-300 hover:border-forest-400"
                      }`}
                    >
                      {isTe ? chip.te : chip.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hidden spam honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />
          </div>

          {/* 4. CONFIRM */}
          <div className="space-y-2.5 pt-1">
            <button
              type="submit"
              disabled={submitting || !selectedSlot || Boolean(holidayForDate)}
              className="btn-lift w-full min-h-[54px] rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-base sm:text-lg shadow-emerald disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isTe ? "బుక్ అవుతోంది..." : "Confirming..."}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-turmeric-400" />
                  <span>{isTe ? "నిర్ధారించండి" : "Confirm"}</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-ink-body">
              {isTe
                ? "మీ వివరాలను సిబ్బంది మాత్రమే చూస్తారు. లాగిన్ లేదా పేమెంట్ అవసరం లేదు."
                : "Your details are visible only to clinic staff. No login or payment required."}
            </p>
          </div>
        </form>
      </div>

      {/* Always-visible Fallback Call & WhatsApp */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href={CLINIC_PHONE_LINK}
          className="min-h-[50px] flex items-center justify-center gap-2 rounded-full bg-white border border-ivory-300 shadow-xs text-ink-heading font-semibold text-sm hover:bg-ivory-100 transition-colors"
        >
          <Phone className="w-4 h-4 text-forest-900" />
          <span>{isTe ? "కాల్ చేయండి" : `Call ${CLINIC_PHONE}`}</span>
        </a>
        <a
          href={fallbackWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[50px] flex items-center justify-center gap-2 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-semibold text-sm shadow-turmeric transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      <p className="text-center text-xs text-ink-body flex items-center justify-center gap-1.5">
        <MapPin className="w-3.5 h-3.5 text-forest-900 shrink-0" />
        <span>James Garden, Beside Navata Transport, Nellore</span>
      </p>
    </div>
  );
}
