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
      {/* Top Welcome Card */}
      <div className="bg-gradient-to-r from-forest-900 to-forest-800 text-ivory-50 p-6 sm:p-8 rounded-3xl border border-forest-700 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold text-gold-400 tracking-wider">
            Clinical Operations Dashboard
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-ivory-50 mt-1">
            Welcome, Dr. Jamal Khan & Reception Desk
          </h2>
          <p className="text-xs sm:text-sm text-sage-200 mt-1">
            Real-time appointment schedule, capacity monitor, and content management for Nellore Clinic.
          </p>
        </div>

        <button
          onClick={loadData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-800 hover:bg-forest-700 border border-forest-600 text-ivory-100 text-xs font-semibold transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Bookings */}
        <div className="bg-white p-5 rounded-2xl border border-ivory-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-forest-600 uppercase">
              Total Requests
            </span>
            <div className="text-2xl font-bold font-heading text-forest-900 mt-1">
              {totalCount}
            </div>
            <div className="text-[11px] text-sage-700 mt-0.5">All-time bookings</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Action Required */}
        <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-800 uppercase">
              Pending Review
            </span>
            <div className="text-2xl font-bold font-heading text-amber-900 mt-1">
              {pendingCount}
            </div>
            <div className="text-[11px] text-amber-700 mt-0.5">Requires confirmation</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Confirmed */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/20 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase">
              Confirmed Slots
            </span>
            <div className="text-2xl font-bold font-heading text-emerald-900 mt-1">
              {confirmedCount}
            </div>
            <div className="text-[11px] text-emerald-700 mt-0.5">Ready for consultation</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Cancelled */}
        <div className="bg-white p-5 rounded-2xl border border-ivory-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-rose-700 uppercase">
              Cancelled / Slot Freed
            </span>
            <div className="text-2xl font-bold font-heading text-rose-900 mt-1">
              {cancelledCount}
            </div>
            <div className="text-[11px] text-rose-600 mt-0.5">Reopened capacity</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Pending & Recent Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Pending Requests requiring attention */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-ivory-300 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
            <div>
              <h3 className="text-lg font-bold font-heading text-forest-900">
                Recent Appointment Requests
              </h3>
              <p className="text-xs text-forest-600">
                Verify phone details and confirm slot allocation with patient.
              </p>
            </div>
            <Link
              href="/admin/appointments"
              className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-12 text-forest-600 text-xs">
              No appointments registered yet.
            </div>
          ) : (
            <div className="divide-y divide-ivory-200">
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
                        <span className="font-bold text-sm text-forest-900">
                          {apt.patient_name}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            apt.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-800"
                              : apt.status === "pending"
                              ? "bg-amber-100 text-amber-800"
                              : apt.status === "rescheduled"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {apt.status}
                        </span>
                        <span className="text-[11px] font-mono text-sage-700">
                          #{apt.reference_no}
                        </span>
                      </div>

                      <div className="text-xs text-forest-700">
                        <strong>Service:</strong> {apt.service_name}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-sage-800">
                        <span>
                          📅 <strong>{formatDate(apt.requested_date)}</strong>
                        </span>
                        <span>⏰ {apt.requested_time_slot}</span>
                        <span>📞 {apt.phone}</span>
                      </div>

                      {apt.non_sensitive_message && (
                        <div className="text-xs text-forest-600 italic bg-ivory-50 p-2 rounded-lg mt-1 border border-ivory-200">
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
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                        >
                          Confirm
                        </button>
                      )}

                      {apt.status !== "cancelled" && (
                        <button
                          onClick={() => handleQuickStatusChange(apt.id, "cancelled")}
                          className="px-2.5 py-1.5 rounded-xl bg-ivory-100 hover:bg-rose-50 text-rose-700 text-xs font-semibold border border-ivory-300 transition-colors"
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
          <div className="bg-white rounded-3xl border border-ivory-300 shadow-sm p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-900">
              Clinic Catalog Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-ivory-50 border border-ivory-200">
                <span className="font-semibold text-forest-900">Active Services:</span>
                <span className="font-bold text-forest-700 bg-white px-2 py-0.5 rounded border border-ivory-300">
                  {services.filter((s) => s.is_active).length} therapies
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-ivory-50 border border-ivory-200">
                <span className="font-semibold text-forest-900">Clinic City:</span>
                <span className="font-bold text-forest-700">Nellore, AP</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-ivory-50 border border-ivory-200">
                <span className="font-semibold text-forest-900">Consultation Schedule:</span>
                <span className="font-bold text-forest-700">6 Days + Sun AM</span>
              </div>
            </div>
          </div>

          {/* Recent Audit Events preview */}
          <div className="bg-white rounded-3xl border border-ivory-300 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-forest-900">
                Recent Audit Events
              </h3>
              <Link href="/admin/audit" className="text-xs text-forest-700 font-bold hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {auditEvents.slice(0, 4).map((evt) => (
                <div key={evt.id} className="text-xs border-l-2 border-gold-500 pl-3 py-1 space-y-0.5">
                  <div className="font-bold text-forest-900">{evt.action}</div>
                  <div className="text-[11px] text-sage-800">
                    {evt.entity_type} {evt.entity_id ? `• #${evt.entity_id}` : ""}
                  </div>
                  <div className="text-[10px] text-forest-500">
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
