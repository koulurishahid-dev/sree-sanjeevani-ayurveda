import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates an authentic healthcare booking reference.
 * Format: SSAV-YYYYMMDD-XXXX (e.g. SSAV-20261027-9482)
 */
export function generateBookingReference(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `SSAV-${dateStr}-${randomSuffix}`;
}

/**
 * Formats standard Indian Rupee currency.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats ISO date (YYYY-MM-DD) safely in local time to human readable format (e.g., 28 Oct 2026).
 */
export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const [y, m, d] = dateString.split("-").map(Number);
  const date = y && m && d ? new Date(y, m - 1, d) : new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Returns local YYYY-MM-DD string for a given Date object.
 */
export function toLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Formats time string (HH:mm) to AM/PM format.
 */
export function formatTimeSlot(timeStr: string): string {
  if (!timeStr) return "";
  const [hours, minutes] = timeStr.split(":");
  const h = parseInt(hours, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  const formattedHours = h % 12 || 12;
  return `${formattedHours}:${minutes} ${ampm}`;
}

/**
 * Generates direct WhatsApp click-to-chat URL with prefilled enquiry.
 */
export function buildWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export interface TimeSlotOption {
  label: string;
  startMinutes: number;
  period: "morning" | "afternoon" | "evening";
}

function minutesTo12Hour(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

/**
 * Generates OPD 30-minute time slots for a specific date:
 * Mon–Sat: 9:00 AM – 10:00 PM | Sunday: 9:00 AM – 10:30 PM
 */
export function getTimeSlotsForDate(dateString?: string): TimeSlotOption[] {
  let dayOfWeek = 1;
  if (dateString) {
    const [y, m, d] = dateString.split("-").map(Number);
    if (y && m && d) dayOfWeek = new Date(y, m - 1, d).getDay();
  }
  const endMinutes = dayOfWeek === 0 ? 22 * 60 + 30 : 22 * 60;
  const slots: TimeSlotOption[] = [];
  for (let start = 9 * 60; start < endMinutes; start += 30) {
    const period: TimeSlotOption["period"] =
      start < 13 * 60 ? "morning" : start < 17 * 60 ? "afternoon" : "evening";
    slots.push({
      label: `${minutesTo12Hour(start)} - ${minutesTo12Hour(start + 30)}`,
      startMinutes: start,
      period,
    });
  }
  return slots;
}

/**
 * Builds a one-click Google Calendar event URL for a booked appointment.
 */
export function buildGoogleCalendarLink(params: {
  title: string;
  dateString: string;
  timeSlot: string;
  details: string;
  location: string;
}): string {
  const [y, m, d] = params.dateString.split("-").map(Number);
  if (!y || !m || !d) return "https://calendar.google.com";
  const parsePart = (part: string) => {
    const match = part.trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return { h: 9, min: 0 };
    let h = parseInt(match[1], 10);
    const min = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === "PM" && h !== 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    return { h, min };
  };
  const [startStr, endStr] = params.timeSlot.split("-");
  const start = parsePart(startStr || "09:00 AM");
  const end = parsePart(endStr || "09:30 AM");
  const fmt = (hh: number, mm: number) =>
    `${params.dateString.replace(/-/g, "")}T${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}00`;
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", params.title);
  url.searchParams.set("dates", `${fmt(start.h, start.min)}/${fmt(end.h, end.min)}`);
  url.searchParams.set("details", params.details);
  url.searchParams.set("location", params.location);
  url.searchParams.set("ctz", "Asia/Kolkata");
  return url.toString();
}

/**
 * Standard appointment time slots for Sree Sanjeevani clinic (9:00 AM – 10:00 PM)
 */
export const STANDARD_TIME_SLOTS = getTimeSlotsForDate().map((s) => s.label);
