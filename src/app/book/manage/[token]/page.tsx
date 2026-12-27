"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ArrowLeft,
  Phone,
  AlertCircle,
} from "lucide-react";
import { AppointmentRequest, ClinicHoliday, ClinicOpeningHours } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate, toLocalDateString, getTimeSlotsForDate } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function ManageBookingPage() {
  const params = useParams();
  const token = String(params?.token || "");
  const { language } = useLanguage();
  const isTe = language === "te";

  const todayStr = useMemo(() => toLocalDateString(new Date()), []);
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toLocalDateString(d);
  }, []);

  const [booking, setBooking] = useState<AppointmentRequest | null>(null);
  const [allBookings, setAllBookings] = useState<AppointmentRequest[]>([]);
  const [openingHours, setOpeningHours] = useState<ClinicOpeningHours[]>([]);
  const [holidays, setHolidays] = useState<ClinicHoliday[]>([]);
  const [loading, setLoading] = useState(true);

  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [newDate, setNewDate] = useState(todayStr);
  const [newSlot, setNewSlot] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [b, all, hrs, hols] = await Promise.all([
      clinicStore.getAppointmentByToken(token),
      clinicStore.getAppointments(),
      clinicStore.getOpeningHours(),
      clinicStore.getHolidays(),
    ]);
    setBooking(b);
    setAllBookings(all);
    setOpeningHours(hrs);
    setHolidays(hols);
    if (b) setNewDate(b.requested_date);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const freeSlots = useMemo(() => {
    if (holidays.some((h) => h.holiday_date === newDate)) return [];
    const [y, m, d] = newDate.split("-").map(Number);
    const dow = y && m && d ? new Date(y, m - 1, d).getDay() : 1;
    const schedule = openingHours.find((h) => h.day_of_week === dow) || null;
    const slots = getTimeSlotsForDate(newDate, schedule);
    const now = new Date();
    const isToday = newDate === todayStr;
    const nowMin = now.getHours() * 60 + now.getMinutes() + 10;

    return slots.filter((s) => {
      if (isToday && s.startMinutes <= nowMin) return false;
      return !allBookings.some(
        (a) =>
          a.manage_token !== token &&
          a.requested_date === newDate &&
          a.requested_time_slot === s.label &&
          a.status !== "cancelled"
      );
    });
  }, [newDate, allBookings, openingHours, holidays, todayStr, token]);

  useEffect(() => {
    if (freeSlots.length > 0 && !freeSlots.some((s) => s.label === newSlot)) {
      setNewSlot(freeSlots[0].label);
    }
  }, [freeSlots, newSlot]);

  const handleCancel = async () => {
    setBusy(true);
    setError(null);
    const res = await clinicStore.cancelByToken(token);
    setBusy(false);
    if (!res.success || !res.appointment) {
      setError(res.error || "Could not cancel booking.");
      return;
    }
    setBooking(res.appointment);
    setRescheduleOpen(false);
    setMessage(
      isTe
        ? "బుకింగ్ రద్దు చేయబడింది. ఆ సమయం మరలా ఖాళీ అయింది."
        : "Booking cancelled. The slot has reopened automatically."
    );
  };

  const handleReschedule = async () => {
    if (!newSlot) return;
    setBusy(true);
    setError(null);
    const res = await clinicStore.rescheduleByToken(token, newDate, newSlot);
    setBusy(false);
    if (!res.success || !res.appointment) {
      setError(res.error || "Could not reschedule booking.");
      return;
    }
    setBooking(res.appointment);
    setRescheduleOpen(false);
    setMessage(
      isTe
        ? "మీ అపాయింట్‌మెంట్ సమయం మార్చబడింది!"
        : "Your appointment has been rescheduled!"
    );
    await load();
  };

  return (
    <div className="min-h-screen bg-ivory py-10 sm:py-14">
      <div className="max-w-lg mx-auto px-4 space-y-5">
        <Link
          href="/book"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isTe ? "బుకింగ్ పేజీకి తిరిగి వెళ్ళండి" : "Back to Booking"}</span>
        </Link>

        {loading ? (
          <div className="h-64 bg-white rounded-card border border-ivory-300 animate-pulse" />
        ) : !booking ? (
          <div className="bg-white rounded-card border border-ivory-300 p-8 text-center space-y-3 shadow-card">
            <AlertCircle className="w-10 h-10 text-terracotta-600 mx-auto" />
            <h1 className="text-2xl font-heading font-semibold text-ink-heading">
              {isTe ? "బుకింగ్ కనబడలేదు" : "Booking Not Found"}
            </h1>
            <p className="text-sm text-ink-body">
              {isTe
                ? "ఈ ప్రైవేట్ లింక్ సరైనది కాదు లేదా గడువు ముగిసింది."
                : "This private booking link is invalid or was made on another device."}
            </p>
            <a
              href="tel:+917075649399"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 text-white font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-turmeric-400" />
              <span>Call +91 70756 49399</span>
            </a>
          </div>
        ) : (
          <div className="bg-white rounded-card border border-ivory-300 shadow-card p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-ivory-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-body">
                  {isTe ? "మీ బుకింగ్ వివరాలు" : "Manage Your Booking"}
                </p>
                <h1 className="text-2xl font-heading font-semibold text-ink-heading mt-0.5">
                  {booking.reference_no}
                </h1>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${
                  booking.status === "cancelled"
                    ? "bg-rose-50 text-rose-800 border-rose-200"
                    : "bg-forest-50 text-forest-900 border-forest-200"
                }`}
              >
                {booking.status.replace("_", " ")}
              </span>
            </div>

            {message && (
              <div className="p-3.5 rounded-xl bg-forest-50 border border-forest-200 text-forest-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm bg-ivory-100 rounded-2xl p-4 border border-ivory-300">
              <div>
                <span className="text-xs text-ink-body block">{isTe ? "తేదీ" : "Date"}</span>
                <span className="font-semibold text-ink-heading flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-forest-900" />
                  {formatDate(booking.requested_date)}
                </span>
              </div>
              <div>
                <span className="text-xs text-ink-body block">{isTe ? "సమయం" : "Time"}</span>
                <span className="font-semibold text-forest-900 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  {booking.requested_time_slot}
                </span>
              </div>
              <div>
                <span className="text-xs text-ink-body block">{isTe ? "పేరు" : "Patient"}</span>
                <span className="font-semibold text-ink-heading">{booking.patient_name}</span>
              </div>
              <div>
                <span className="text-xs text-ink-body block">{isTe ? "ఫోన్" : "Mobile"}</span>
                <span className="font-semibold text-ink-heading">{booking.phone}</span>
              </div>
            </div>

            {booking.status !== "cancelled" && !rescheduleOpen && (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setRescheduleOpen(true);
                    setMessage(null);
                  }}
                  className="min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm"
                >
                  <RefreshCw className="w-4 h-4 text-turmeric-400" />
                  <span>{isTe ? "సమయం మార్చండి" : "Reschedule"}</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleCancel}
                  className="min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-semibold text-sm"
                >
                  <XCircle className="w-4 h-4" />
                  <span>{isTe ? "రద్దు చేయండి" : "Cancel"}</span>
                </button>
              </div>
            )}

            {rescheduleOpen && (
              <div className="space-y-4 pt-2 border-t border-ivory-200">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewDate(todayStr)}
                    className={`min-h-[44px] rounded-xl border text-xs font-semibold ${
                      newDate === todayStr
                        ? "bg-forest-900 text-white border-forest-900"
                        : "bg-ivory-100 text-ink-heading border-ivory-300"
                    }`}
                  >
                    {isTe ? "ఈరోజు" : "Today"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewDate(tomorrowStr)}
                    className={`min-h-[44px] rounded-xl border text-xs font-semibold ${
                      newDate === tomorrowStr
                        ? "bg-forest-900 text-white border-forest-900"
                        : "bg-ivory-100 text-ink-heading border-ivory-300"
                    }`}
                  >
                    {isTe ? "రేపు" : "Tomorrow"}
                  </button>
                  <input
                    type="date"
                    min={todayStr}
                    value={newDate}
                    onChange={(e) => e.target.value && setNewDate(e.target.value)}
                    className="min-h-[44px] px-2 rounded-xl border border-ivory-300 bg-ivory-100 text-xs font-semibold text-ink-heading"
                  />
                </div>

                {freeSlots.length === 0 ? (
                  <p className="text-sm text-ink-body">
                    {isTe ? "ఈ రోజు ఖాళీ స్లాట్లు లేవు." : "No free slots on this date."}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                    {freeSlots.map((s) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setNewSlot(s.label)}
                        className={`min-h-[44px] px-2 rounded-xl border text-xs font-semibold ${
                          newSlot === s.label
                            ? "bg-forest-900 text-white border-forest-900"
                            : "bg-white text-ink-heading border-ivory-300"
                        }`}
                      >
                        {s.label.replace(" - ", "–")}
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRescheduleOpen(false)}
                    className="min-h-[46px] rounded-full border border-ivory-300 text-sm font-semibold text-ink-heading"
                  >
                    {isTe ? "వద్దు" : "Keep Current"}
                  </button>
                  <button
                    type="button"
                    disabled={busy || !newSlot}
                    onClick={handleReschedule}
                    className="min-h-[46px] rounded-full bg-turmeric-500 text-forest-950 font-semibold text-sm disabled:opacity-50"
                  >
                    {isTe ? "సమయం సేవ్ చేయండి" : "Save New Slot"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
