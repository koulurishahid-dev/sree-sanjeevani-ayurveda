"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  CheckCircle2,
  UserCheck,
  RefreshCw,
  ArrowRight,
  Phone,
  Users,
  Stethoscope,
  Settings,
  Activity,
  Plus,
} from "lucide-react";
import { AppointmentRequest, AuditEvent } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { getKolkataNow } from "@/lib/utils";
import { useAdminAuth } from "@/context/AdminAuthContext";

const STATUS_BADGE: Record<string, string> = {
  booked: "bg-[#EEF3EA] text-[#173524] border-[#C8901E]/35",
  pending: "bg-[#FBF5E6] text-[#8C6A2F] border-[#C8901E]/45",
  confirmed: "bg-[#EEF3EA] text-[#173524] border-[#2F5D3A]/35",
  rescheduled: "bg-[#FBF5E6] text-[#8C6A2F] border-[#C8901E]/45",
  arrived: "bg-sky-50 text-sky-900 border-sky-200",
  completed: "bg-emerald-50 text-emerald-900 border-emerald-200",
  no_show: "bg-amber-50 text-amber-900 border-amber-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function AdminDashboardPage() {
  const { user } = useAdminAuth();
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const todayStr = useMemo(() => getKolkataNow().dateStr, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [aptData, audData] = await Promise.all([
      clinicStore.getAppointments(),
      clinicStore.getAuditEvents(),
    ]);
    setAppointments(aptData);
    setAuditEvents(audData);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
    const onSync = () => loadData();
    window.addEventListener("storage", onSync);
    window.addEventListener("ssav_booking_sync", onSync);
    let ch: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      ch = new BroadcastChannel("ssav_booking_sync");
      ch.onmessage = () => loadData();
    }
    return () => {
      window.removeEventListener("storage", onSync);
      window.removeEventListener("ssav_booking_sync", onSync);
      ch?.close();
    };
  }, [loadData]);

  const todaysList = useMemo(
    () =>
      appointments
        .filter((a) => a.requested_date === todayStr && a.status !== "cancelled")
        .sort((a, b) => a.requested_time_slot.localeCompare(b.requested_time_slot)),
    [appointments, todayStr]
  );

  const stats = useMemo(
    () => [
      {
        label: "Today's Active",
        value: todaysList.length,
        sub: "Scheduled for today (IST)",
        icon: Calendar,
        accent: "text-[#173524] bg-[#EEF3EA] border-[#C8901E]/35",
      },
      {
        label: "Arrived / Waiting",
        value: todaysList.filter((a) => a.status === "arrived").length,
        sub: "Checked in at clinic",
        icon: UserCheck,
        accent: "text-sky-900 bg-sky-50 border-sky-200",
      },
      {
        label: "Completed Today",
        value: todaysList.filter((a) => a.status === "completed").length,
        sub: "Consultations finished",
        icon: CheckCircle2,
        accent: "text-emerald-900 bg-emerald-50 border-emerald-200",
      },
      {
        label: "Total Bookings",
        value: appointments.filter((a) => a.status !== "cancelled").length,
        sub: "Active across all dates",
        icon: Activity,
        accent: "text-[#8C6A2F] bg-[#FBF5E6] border-[#C8901E]/45",
      },
    ],
    [todaysList, appointments]
  );

  const markStatus = async (id: string, status: "arrived" | "completed") => {
    await clinicStore.updateAppointmentStatus(id, status, undefined, undefined, undefined, user?.email);
    await loadData();
  };

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#173524] via-[#1F3D2B] to-[#132B1D] text-[#FAF5EA] p-6 sm:p-8 border border-[#C8901E]/45 shadow-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(200,144,30,0.22)_0%,transparent_70%)]"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#E5B94C] font-semibold">
              Executive Operations Dashboard · {todayStr}
            </p>
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#FAF5EA]">
              Welcome, {user?.name || "Clinic Team"}
            </h2>
            <p className="text-sm text-[#F4EBD9]/80 max-w-xl">
              Live queue for Doctor OP, Keraliya Panchakarma treatments, and Video Call appointments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/admin/appointments"
              className="min-h-[42px] px-5 rounded-full bg-[#C8901E] hover:bg-[#D4A32E] text-[#173524] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Booking</span>
            </Link>
            <Link
              href="/admin/staff"
              className="min-h-[42px] px-4 rounded-full bg-white/10 hover:bg-white/15 text-[#FAF5EA] border border-[#C8901E]/40 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Users className="w-4 h-4 text-[#E5B94C]" />
              <span>Staff</span>
            </Link>
            <button
              type="button"
              onClick={loadData}
              className="min-h-[42px] px-4 rounded-full bg-white/10 hover:bg-white/15 text-[#FAF5EA] border border-white/20 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-[#FAF5EA] rounded-2xl border border-[#C8901E]/30 p-5 shadow-xs hover:border-[#C8901E]/60 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5C4636]">
                  {card.label}
                </span>
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${card.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <div className="text-3xl font-heading font-semibold text-[#173524] leading-none">
                  {card.value}
                </div>
                <p className="text-[11px] text-[#5C4636] mt-1.5">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Split: Today's Queue + Quick Management / Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Queue (8 cols) */}
        <section className="lg:col-span-8 bg-[#FAF5EA] rounded-2xl border border-[#C8901E]/30 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-[#C8901E]/25 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-heading font-semibold text-[#173524]">
                Today&apos;s Live Queue
              </h3>
              <p className="text-xs text-[#5C4636]">Doctor OP, Treatment &amp; Video Call</p>
            </div>
            <Link
              href="/admin/appointments"
              className="text-xs font-semibold text-[#173524] hover:text-[#8C6A2F] inline-flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {todaysList.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#173524]">No active appointments for today yet.</p>
              <p className="text-xs text-[#5C4636]">
                New online bookings appear here automatically, or add a walk-in from Appointments.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#C8901E]/18">
              {todaysList.slice(0, 6).map((apt) => (
                <div
                  key={apt.id}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/60 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[#173524] inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#8C6A2F]" />
                        {apt.requested_time_slot.replace(" - ", "–")}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#C8901E]/35 text-[#173524]">
                        {apt.appointment_kind === "video_call" || apt.consultation_mode === "online_video"
                          ? "Video Call"
                          : apt.appointment_kind === "treatment"
                          ? "Treatment"
                          : "Doctor OP"}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${
                          STATUS_BADGE[apt.status] || STATUS_BADGE.booked
                        }`}
                      >
                        {apt.status.replace("_", " ")}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 text-sm">
                      <span className="font-semibold text-[#173524] truncate">{apt.patient_name}</span>
                      <span className="text-xs text-[#5C4636]">{apt.phone}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => markStatus(apt.id, "arrived")}
                      className="px-2.5 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-[11px] font-semibold"
                    >
                      Arrived
                    </button>
                    <button
                      type="button"
                      onClick={() => markStatus(apt.id, "completed")}
                      className="px-2.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-[11px] font-semibold"
                    >
                      Done
                    </button>
                    <a
                      href={`tel:${apt.phone.replace(/\s+/g, "")}`}
                      className="p-2 rounded-full bg-[#173524] hover:bg-[#1F3D2B] text-[#E5B94C]"
                      title="Call patient"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right Column: Quick Links + Recent Activity (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-[#FAF5EA] rounded-2xl border border-[#C8901E]/30 p-5 shadow-xs space-y-3">
            <h3 className="text-lg font-heading font-semibold text-[#173524]">
              Quick Controls
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { href: "/admin/appointments", label: "Appointments & Walk-ins", icon: Calendar },
                { href: "/admin/staff", label: "Add & Manage Staff", icon: Users },
                { href: "/admin/services", label: "Treatments & Services", icon: Stethoscope },
                { href: "/admin/settings", label: "OPD Hours & Holidays", icon: Settings },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EEF3EA] border border-[#C8901E]/25 text-xs font-semibold text-[#173524] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#8C6A2F]" />
                      <span>{link.label}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C6A2F]" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="bg-[#FAF5EA] rounded-2xl border border-[#C8901E]/30 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-heading font-semibold text-[#173524]">
                Recent Activity
              </h3>
              <Link href="/admin/audit" className="text-[11px] font-semibold text-[#8C6A2F] hover:underline">
                Audit Log
              </Link>
            </div>
            <div className="space-y-2.5">
              {auditEvents.slice(0, 4).map((evt) => (
                <div key={evt.id} className="text-xs pb-2 border-b border-[#C8901E]/15 last:border-0 last:pb-0">
                  <div className="font-semibold text-[#173524]">
                    {evt.action.replace(/_/g, " ")}
                  </div>
                  <div className="text-[11px] text-[#5C4636] truncate">
                    {evt.admin_email} {evt.entity_id ? `· ${evt.entity_id}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
