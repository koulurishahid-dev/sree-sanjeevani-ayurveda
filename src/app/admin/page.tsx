"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Search,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Stethoscope,
  BookOpen,
  MessageCircle,
} from "lucide-react";
import { AppointmentRequest, Service, AuditEvent } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate, buildWhatsAppLink } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const [aptData, srvData, audData] = await Promise.all([
      clinicStore.getAppointments(),
      clinicStore.getServices(),
      clinicStore.getAuditEvents(),
    ]);
    setAppointments(aptData);
    setServices(srvData);
    setAuditEvents(audData);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalCount = appointments.length;
  const pendingCount = appointments.filter((a) => a.status === "pending").length;
  const confirmedCount = appointments.filter((a) => a.status === "confirmed").length;
  const cancelledCount = appointments.filter((a) => a.status === "cancelled").length;

  const todayStr = new Date().toISOString().split("T")[0];
  const todaysAppointments = appointments.filter(
    (a) => a.requested_date === todayStr && a.status !== "cancelled"
  );

  const handleQuickStatusChange = async (
    id: string,
    status: "confirmed" | "cancelled"
  ) => {
    await clinicStore.updateAppointmentStatus(id, status);
    loadData();
  };

  return (
    <div className="space-y-8">
      {/* Top Welcome Card: Deep Green & White */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-white p-6 sm:p-8 rounded-3xl border border-forest-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-extrabold text-emerald-300 tracking-wider">
            Clinical Operations Dashboard
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mt-1">
            Welcome, Dr. Khaja Mastan & Reception Desk
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
            Real-time appointment schedule, capacity monitor, and content management for Nellore Clinic.
          </p>
        </div>

        <button
          onClick={loadData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-emerald"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Metric Cards Grid: Crisp White Cards with Green Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Bookings */}
        <div className="bg-white p-5 rounded-3xl border-2 border-emerald-100 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase">
              Total Requests
            </span>
            <div className="text-2xl font-extrabold font-heading text-forest-950 mt-1">
              {totalCount}
            </div>
            <div className="text-[11px] text-emerald-800 font-semibold mt-0.5">All-time bookings</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-emerald-700 flex items-center justify-center border border-emerald-200 shadow-xs">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Action Required */}
        <div className="bg-white p-5 rounded-3xl border-2 border-amber-200 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase">
              Pending Review
            </span>
            <div className="text-2xl font-extrabold font-heading text-amber-950 mt-1">
              {pendingCount}
            </div>
            <div className="text-[11px] text-amber-700 font-semibold mt-0.5">Requires confirmation</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Confirmed */}
        <div className="bg-white p-5 rounded-3xl border-2 border-emerald-300 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-800 uppercase">
              Confirmed Slots
            </span>
            <div className="text-2xl font-extrabold font-heading text-emerald-950 mt-1">
              {confirmedCount}
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Ready for consultation</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Cancelled */}
        <div className="bg-white p-5 rounded-3xl border-2 border-emerald-100 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-rose-700 uppercase">
              Cancelled / Slot Freed
            </span>
            <div className="text-2xl font-extrabold font-heading text-rose-950 mt-1">
              {cancelledCount}
            </div>
            <div className="text-[11px] text-rose-600 font-semibold mt-0.5">Reopened capacity</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200">
            <XCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Pending & Recent Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Pending Requests requiring attention */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-emerald-100 shadow-card p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
            <div>
              <h3 className="text-lg font-extrabold font-heading text-forest-950">
                Recent Appointment Requests
              </h3>
              <p className="text-xs text-forest-700">
                Verify phone details and confirm slot allocation with patient.
              </p>
            </div>
            <Link
              href="/admin/appointments"
              className="text-xs font-extrabold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 bg-forest-50 px-3 py-1 rounded-full border border-emerald-200"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-12 text-forest-600 text-xs font-bold">
              No appointments registered yet.
            </div>
          ) : (
            <div className="divide-y divide-emerald-50">
              {appointments.slice(0, 5).map((apt) => {
                const whatsappChat = buildWhatsAppLink(
                  apt.phone,
                  `Namaste ${apt.patient_name}, this is Sree Sanjeevani Ayurvedha Vaidyalayam regarding your appointment request ${apt.reference_no} for ${apt.service_name} on ${formatDate(apt.requested_date)} at ${apt.requested_time_slot}.`
                );

                return (
                  <div
                    key={apt.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-forest-950">
                          {apt.patient_name}
                        </span>
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                            apt.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                              : apt.status === "pending"
                              ? "bg-amber-100 text-amber-900 border border-amber-300"
                              : apt.status === "rescheduled"
                              ? "bg-blue-100 text-blue-900 border border-blue-300"
                              : "bg-rose-100 text-rose-900 border border-rose-300"
                          }`}
                        >
                          {apt.status}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-800 font-bold">
                          #{apt.reference_no}
                        </span>
                      </div>

                      <div className="text-xs text-forest-800 font-medium">
                        <strong>Service:</strong> {apt.service_name}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-forest-700">
                        <span>
                          📅 <strong>{formatDate(apt.requested_date)}</strong>
                        </span>
                        <span>⏰ {apt.requested_time_slot}</span>
                        <span>📞 {apt.phone}</span>
                      </div>

                      {apt.non_sensitive_message && (
                        <div className="text-xs text-forest-800 italic bg-forest-50/70 p-2 rounded-lg mt-1 border border-emerald-100">
                          &ldquo;{apt.non_sensitive_message}&rdquo;
                        </div>
                      )}
                    </div>

                    {/* Quick Action buttons */}
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <a
                        href={whatsappChat}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>

                      {apt.status === "pending" && (
                        <button
                          onClick={() => handleQuickStatusChange(apt.id, "confirmed")}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-emerald transition-all"
                        >
                          Confirm
                        </button>
                      )}

                      {apt.status !== "cancelled" && (
                        <button
                          onClick={() => handleQuickStatusChange(apt.id, "cancelled")}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200 transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Quick Stats & Recent Audit timeline */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick CMS stats */}
          <div className="bg-white rounded-3xl border-2 border-emerald-100 shadow-card p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Clinic Catalog Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-forest-50 border border-emerald-100">
                <span className="font-bold text-forest-950">Active Services:</span>
                <span className="font-extrabold text-emerald-800 bg-white px-2.5 py-0.5 rounded-md border border-emerald-200">
                  {services.filter((s) => s.is_active).length} therapies
                </span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-forest-50 border border-emerald-100">
                <span className="font-bold text-forest-950">Clinic City:</span>
                <span className="font-extrabold text-emerald-800">Nellore, AP</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-forest-50 border border-emerald-100">
                <span className="font-bold text-forest-950">Consultation Schedule:</span>
                <span className="font-extrabold text-emerald-800">6 Days + Sun AM</span>
              </div>
            </div>
          </div>

          {/* Recent Audit Events preview */}
          <div className="bg-white rounded-3xl border-2 border-emerald-100 shadow-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Recent Audit Events
              </h3>
              <Link href="/admin/audit" className="text-xs text-emerald-700 font-bold hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {auditEvents.slice(0, 4).map((evt) => (
                <div key={evt.id} className="text-xs border-l-3 border-emerald-500 pl-3 py-1 space-y-0.5">
                  <div className="font-bold text-forest-950">{evt.action}</div>
                  <div className="text-[11px] text-forest-700">
                    {evt.entity_type} {evt.entity_id ? `• #${evt.entity_id}` : ""}
                  </div>
                  <div className="text-[10px] text-emerald-800 font-semibold">
                    {new Date(evt.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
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
