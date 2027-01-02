"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Phone,
  Plus,
  CheckCircle2,
  UserCheck,
  UserX,
  XCircle,
  Search,
  Settings,
  X,
  Calendar,
  Clock,
} from "lucide-react";
import {
  AppointmentKind,
  AppointmentRequest,
  AppointmentStatus,
  BookingSource,
  ClinicHoliday,
  ClinicOpeningHours,
  ProblemChip,
} from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate, toLocalDateString, getTimeSlotsForDate } from "@/lib/utils";

const PROBLEM_OPTIONS: ProblemChip[] = [
  "Back pain",
  "Knee pain",
  "Neck stiffness",
  "Stress/Sleep",
  "Other",
];

const STATUS_STYLE: Record<string, string> = {
  booked: "bg-forest-50 text-forest-900 border-forest-200",
  pending: "bg-turmeric-50 text-ink-heading border-turmeric-300",
  confirmed: "bg-forest-50 text-forest-900 border-forest-200",
  rescheduled: "bg-turmeric-50 text-ink-heading border-turmeric-300",
  arrived: "bg-sky-50 text-sky-900 border-sky-200",
  completed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  no_show: "bg-amber-50 text-amber-900 border-amber-300",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function AdminAppointmentsPage() {
  const todayStr = useMemo(() => toLocalDateString(new Date()), []);
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toLocalDateString(d);
  }, []);

  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [openingHours, setOpeningHours] = useState<ClinicOpeningHours[]>([]);
  const [holidays, setHolidays] = useState<ClinicHoliday[]>([]);

  const [dayTab, setDayTab] = useState<"today" | "tomorrow" | "all">("today");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  // 3-tap Walk-in / Phone booking modal
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickDate, setQuickDate] = useState(todayStr);
  const [quickSlot, setQuickSlot] = useState("");
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickProblem, setQuickProblem] = useState<ProblemChip | undefined>(undefined);
  const [quickSource, setQuickSource] = useState<BookingSource>("walk_in");
  const [quickKind, setQuickKind] = useState<AppointmentKind>("doctor_op");
  const [quickError, setQuickError] = useState<string | null>(null);
  const [quickSaving, setQuickSaving] = useState(false);

  const loadAll = useCallback(async () => {
    const [apts, hrs, hols] = await Promise.all([
      clinicStore.getAppointments(),
      clinicStore.getOpeningHours(),
      clinicStore.getHolidays(),
    ]);
    setAppointments(apts);
    setOpeningHours(hrs);
    setHolidays(hols);
  }, []);

  useEffect(() => {
    loadAll();
    const onSync = () => loadAll();
    window.addEventListener("storage", onSync);
    window.addEventListener("ssav_booking_sync", onSync);
    let ch: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      ch = new BroadcastChannel("ssav_booking_sync");
      ch.onmessage = () => loadAll();
    }
    return () => {
      window.removeEventListener("storage", onSync);
      window.removeEventListener("ssav_booking_sync", onSync);
      ch?.close();
    };
  }, [loadAll]);

  const filteredList = useMemo(() => {
    let list = appointments;
    if (dayTab === "today") list = list.filter((a) => a.requested_date === todayStr);
    else if (dayTab === "tomorrow") list = list.filter((a) => a.requested_date === tomorrowStr);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.patient_name.toLowerCase().includes(q) ||
          a.phone.includes(q) ||
          a.reference_no.toLowerCase().includes(q) ||
          (a.problem_chip && a.problem_chip.toLowerCase().includes(q))
      );
    }

    return [...list].sort((a, b) => {
      if (a.requested_date !== b.requested_date) {
        return a.requested_date.localeCompare(b.requested_date);
      }
      return a.requested_time_slot.localeCompare(b.requested_time_slot);
    });
  }, [appointments, dayTab, searchQuery, todayStr, tomorrowStr]);

  const todayStats = useMemo(() => {
    const todays = appointments.filter((a) => a.requested_date === todayStr);
    return {
      total: todays.filter((a) => a.status !== "cancelled").length,
      arrived: todays.filter((a) => a.status === "arrived").length,
      completed: todays.filter((a) => a.status === "completed").length,
      noShow: todays.filter((a) => a.status === "no_show").length,
    };
  }, [appointments, todayStr]);

  const quickFreeSlots = useMemo(() => {
    if (holidays.some((h) => h.holiday_date === quickDate)) return [];
    const [y, m, d] = quickDate.split("-").map(Number);
    const dow = y && m && d ? new Date(y, m - 1, d).getDay() : 1;
    const schedule = openingHours.find((h) => h.day_of_week === dow) || null;
    const slots = getTimeSlotsForDate(quickDate, schedule);
    return slots.filter(
      (s) =>
        !appointments.some(
          (a) =>
            a.requested_date === quickDate &&
            a.requested_time_slot === s.label &&
            a.status !== "cancelled"
        )
    );
  }, [quickDate, appointments, openingHours, holidays]);

  useEffect(() => {
    if (quickOpen && quickFreeSlots.length > 0 && !quickFreeSlots.some((s) => s.label === quickSlot)) {
      setQuickSlot(quickFreeSlots[0].label);
    }
  }, [quickOpen, quickFreeSlots, quickSlot]);

  const setStatus = async (id: string, status: AppointmentStatus) => {
    setBusyId(id);
    await clinicStore.updateAppointmentStatus(id, status);
    await loadAll();
    setBusyId(null);
  };

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError(null);
    if (!quickSlot) {
      setQuickError("No free slot selected.");
      return;
    }
    if (quickName.trim().length < 2 || quickPhone.replace(/\D/g, "").length < 10) {
      setQuickError("Enter patient name and 10-digit mobile number.");
      return;
    }
    setQuickSaving(true);
    const res = await clinicStore.createAppointment({
      patient_name: quickName.trim(),
      phone: quickPhone.trim(),
      requested_date: quickDate,
      requested_time_slot: quickSlot,
      service_id: quickKind === "video_call" ? "video-consultation" : quickKind === "treatment" ? "treatment" : "doctor-op",
      service_name:
        quickKind === "video_call"
          ? "Video Call (Google Meet)"
          : quickKind === "treatment"
          ? quickProblem || "Treatment / Therapy"
          : "Doctor OP Consultation",
      problem_chip: quickProblem,
      source: quickSource,
      appointment_kind: quickKind,
      consultation_mode: quickKind === "video_call" ? "online_video" : "in_clinic",
      online_platform: quickKind === "video_call" ? "Google Meet" : undefined,
      consent_obtained: true,
    });
    setQuickSaving(false);
    if (!res.success) {
      setQuickError(res.error || "Could not add booking.");
      return;
    }
    setQuickOpen(false);
    setQuickName("");
    setQuickPhone("");
    setQuickProblem(undefined);
    await loadAll();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-ink-heading">
            Today&apos;s Appointments
          </h2>
          <p className="text-xs text-ink-body mt-0.5">
            Live connected dashboard · One-tap status updates · Cancelled slots reopen automatically
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setQuickDate(dayTab === "tomorrow" ? tomorrowStr : todayStr);
              setQuickError(null);
              setQuickOpen(true);
            }}
            className="min-h-[44px] px-4 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-emerald"
          >
            <Plus className="w-4 h-4 text-turmeric-400" />
            <span>Add Walk-in / Phone</span>
          </button>
          <Link
            href="/admin/settings"
            className="min-h-[44px] px-4 rounded-full bg-white hover:bg-ivory-100 text-ink-heading border border-ivory-300 font-semibold text-sm inline-flex items-center gap-2"
          >
            <Settings className="w-4 h-4 text-forest-900" />
            <span>Hours &amp; Holidays</span>
          </Link>
        </div>
      </div>

      {/* Today Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-card border border-ivory-300 p-4">
          <div className="text-xs text-ink-body font-medium">Today Active</div>
          <div className="text-2xl font-bold text-ink-heading mt-0.5">{todayStats.total}</div>
        </div>
        <div className="bg-white rounded-card border border-ivory-300 p-4">
          <div className="text-xs text-sky-800 font-medium">Arrived</div>
          <div className="text-2xl font-bold text-sky-900 mt-0.5">{todayStats.arrived}</div>
        </div>
        <div className="bg-white rounded-card border border-ivory-300 p-4">
          <div className="text-xs text-emerald-800 font-medium">Completed</div>
          <div className="text-2xl font-bold text-emerald-900 mt-0.5">{todayStats.completed}</div>
        </div>
        <div className="bg-white rounded-card border border-ivory-300 p-4">
          <div className="text-xs text-amber-800 font-medium">No-show</div>
          <div className="text-2xl font-bold text-amber-900 mt-0.5">{todayStats.noShow}</div>
        </div>
      </div>

      {/* Day Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-white border border-ivory-300 p-1 text-sm font-semibold">
          {(["today", "tomorrow", "all"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDayTab(tab)}
              className={`px-4 py-1.5 rounded-full capitalize transition-colors ${
                dayTab === tab ? "bg-forest-900 text-white" : "text-ink-body hover:text-ink-heading"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-ink-body absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, phone, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[42px] pl-10 pr-3 rounded-full border border-ivory-300 bg-white text-sm text-ink-heading focus:ring-2 focus:ring-forest-500"
          />
        </div>
      </div>

      {/* Appointment List */}
      <div className="space-y-3">
        {filteredList.length === 0 ? (
          <div className="bg-white rounded-card border border-ivory-300 p-10 text-center text-sm text-ink-body">
            No appointments found for this view. Tap <strong>Add Walk-in / Phone</strong> to add one in 3 taps.
          </div>
        ) : (
          filteredList.map((apt) => {
            const busy = busyId === apt.id;
            const statusClass = STATUS_STYLE[apt.status] || STATUS_STYLE.booked;
            return (
              <div
                key={apt.id}
                className="bg-white rounded-card border border-ivory-300 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 min-w-0">
                  <div className="shrink-0 sm:w-40">
                    <div className="text-sm font-bold text-forest-900 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{apt.requested_time_slot.replace(" - ", "–")}</span>
                    </div>
                    {dayTab === "all" && (
                      <div className="text-xs text-ink-body flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {formatDate(apt.requested_date)}
                      </div>
                    )}
                    <div className="text-[11px] font-mono text-ink-body mt-0.5">
                      {apt.reference_no}
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-ink-heading truncate">
                        {apt.patient_name}
                      </span>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border capitalize ${statusClass}`}>
                        {apt.status.replace("_", " ")}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-turmeric-50 border border-turmeric-300 text-forest-950">
                        {apt.appointment_kind === "video_call" || apt.consultation_mode === "online_video"
                          ? `Video Call${apt.online_platform ? ` (${apt.online_platform})` : ""}`
                          : apt.appointment_kind === "treatment"
                          ? "Treatment"
                          : "Doctor OP"}
                      </span>
                      {apt.source && apt.source !== "online" && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-ivory-100 border border-ivory-300 text-ink-body capitalize">
                          {apt.source.replace("_", "-")}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-body">
                      <span className="font-medium text-ink-heading">{apt.phone}</span>
                      <span>{apt.problem_chip || apt.service_name || "Consultation"}</span>
                    </div>
                  </div>
                </div>

                {/* One-Tap Staff Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setStatus(apt.id, "arrived")}
                    className="min-h-[38px] px-3 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Arrived</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setStatus(apt.id, "completed")}
                    className="min-h-[38px] px-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setStatus(apt.id, "no_show")}
                    className="min-h-[38px] px-3 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    <span>No-show</span>
                  </button>
                  <a
                    href={`tel:${apt.phone.replace(/\s+/g, "")}`}
                    className="min-h-[38px] px-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-turmeric-400" />
                    <span>Call</span>
                  </a>
                  {apt.status !== "cancelled" && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setStatus(apt.id, "cancelled")}
                      className="min-h-[38px] px-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-semibold inline-flex items-center gap-1"
                      title="Cancel and reopen slot"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 3-Tap Walk-In / Phone Booking Modal */}
      {quickOpen && (
        <div className="fixed inset-0 z-50 bg-forest-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card border border-ivory-300 shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
              <h3 className="text-xl font-heading font-semibold text-ink-heading">
                Add Walk-in / Phone Booking
              </h3>
              <button
                type="button"
                onClick={() => setQuickOpen(false)}
                className="p-1.5 rounded-full hover:bg-ivory-100 text-ink-body"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {quickError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                {quickError}
              </div>
            )}

            <form onSubmit={handleQuickAdd} className="space-y-3.5">
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "doctor_op" as AppointmentKind, label: "Doctor OP" },
                    { id: "treatment" as AppointmentKind, label: "Treatment" },
                    { id: "video_call" as AppointmentKind, label: "Video Call" },
                  ]
                ).map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setQuickKind(k.id)}
                    className={`min-h-[38px] rounded-xl border text-xs font-semibold ${
                      quickKind === k.id
                        ? "bg-turmeric-500 text-forest-950 border-turmeric-600"
                        : "bg-white text-ink-body border-ivory-300"
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(["walk_in", "phone"] as BookingSource[]).map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setQuickSource(src)}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold capitalize ${
                      quickSource === src
                        ? "bg-forest-900 text-white border-forest-900"
                        : "bg-ivory-100 text-ink-heading border-ivory-300"
                    }`}
                  >
                    {src.replace("_", "-")}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  min={todayStr}
                  value={quickDate}
                  onChange={(e) => e.target.value && setQuickDate(e.target.value)}
                  className="min-h-[42px] px-3 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm text-ink-heading"
                />
                <select
                  value={quickSlot}
                  onChange={(e) => setQuickSlot(e.target.value)}
                  className="min-h-[42px] px-2 rounded-xl border border-ivory-300 bg-ivory-100/50 text-xs font-semibold text-ink-heading"
                >
                  {quickFreeSlots.length === 0 ? (
                    <option value="">No free slots</option>
                  ) : (
                    quickFreeSlots.map((s) => (
                      <option key={s.label} value={s.label}>
                        {s.label}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <input
                type="text"
                required
                placeholder="Patient name *"
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm text-ink-heading"
              />

              <input
                type="tel"
                required
                inputMode="numeric"
                placeholder="10-digit mobile *"
                value={quickPhone}
                onChange={(e) => setQuickPhone(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-100/50 text-sm text-ink-heading"
              />

              <div className="flex flex-wrap gap-1.5">
                {PROBLEM_OPTIONS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setQuickProblem(quickProblem === p ? undefined : p)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      quickProblem === p
                        ? "bg-turmeric-500 text-forest-950 border-turmeric-600 font-semibold"
                        : "bg-white text-ink-body border-ivory-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={quickSaving || !quickSlot}
                className="w-full min-h-[48px] rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm disabled:opacity-50"
              >
                {quickSaving ? "Saving..." : "Save Booking"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
