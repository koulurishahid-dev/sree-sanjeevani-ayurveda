"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  CalendarDays,
  FileText,
  Phone,
  Mail,
  User,
  MessageCircle,
  Printer,
  Edit3,
  X,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import { AppointmentRequest, AppointmentStatus } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate, formatCurrency, buildWhatsAppLink, STANDARD_TIME_SLOTS } from "@/lib/utils";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [filtered, setFiltered] = useState<AppointmentRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRequest | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<"confirm" | "reschedule" | "cancel" | "notes">("confirm");
  const [adminNotes, setAdminNotes] = useState("");
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleSlot, setRescheduleSlot] = useState("");
  const [loadingAction, setLoadingAction] = useState(false);

  const loadAppointments = async () => {
    const data = await clinicStore.getAppointments();
    setAppointments(data);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  useEffect(() => {
    let result = appointments;

    if (statusFilter !== "all") {
      result = result.filter((a) => a.status === statusFilter);
    }

    if (dateFilter) {
      result = result.filter((a) => a.requested_date === dateFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.reference_no.toLowerCase().includes(q) ||
          a.patient_name.toLowerCase().includes(q) ||
          a.phone.includes(q) ||
          (a.service_name && a.service_name.toLowerCase().includes(q))
      );
    }

    setFiltered(result);
  }, [appointments, statusFilter, dateFilter, searchQuery]);

  const openActionModal = (
    apt: AppointmentRequest,
    action: "confirm" | "reschedule" | "cancel" | "notes"
  ) => {
    setSelectedAppointment(apt);
    setModalAction(action);
    setAdminNotes(apt.admin_notes || "");
    setRescheduleDate(apt.requested_date);
    setRescheduleSlot(apt.requested_time_slot);
    setModalOpen(true);
  };

  const handleExecuteAction = async () => {
    if (!selectedAppointment) return;
    setLoadingAction(true);

    let newStatus: AppointmentStatus = selectedAppointment.status;
    let rDate: string | undefined = undefined;
    let rSlot: string | undefined = undefined;

    if (modalAction === "confirm") {
      newStatus = "confirmed";
    } else if (modalAction === "cancel") {
      newStatus = "cancelled";
    } else if (modalAction === "reschedule") {
      newStatus = "rescheduled";
      rDate = rescheduleDate;
      rSlot = rescheduleSlot;
    }

    await clinicStore.updateAppointmentStatus(
      selectedAppointment.id,
      newStatus,
      adminNotes,
      rDate,
      rSlot
    );

    setLoadingAction(false);
    setModalOpen(false);
    loadAppointments();
  };

  const statuses = [
    { id: "all", label: "All Requests", count: appointments.length },
    { id: "pending", label: "Pending", count: appointments.filter((a) => a.status === "pending").length },
    { id: "confirmed", label: "Confirmed", count: appointments.filter((a) => a.status === "confirmed").length },
    { id: "rescheduled", label: "Rescheduled", count: appointments.filter((a) => a.status === "rescheduled").length },
    { id: "cancelled", label: "Cancelled", count: appointments.filter((a) => a.status === "cancelled").length },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold font-heading text-forest-950">
            Appointments & Slot Management
          </h2>
          <p className="text-xs text-forest-700 mt-1">
            Review patient requests, prevent double-bookings, reschedule slots, and notify patients.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-200 text-forest-900 text-xs font-bold hover:bg-forest-50 transition-colors shadow-xs self-start sm:self-auto"
        >
          <Printer className="w-4 h-4 text-emerald-600" />
          <span>Print Schedule</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {statuses.map((s) => (
          <button
            key={s.id}
            onClick={() => setStatusFilter(s.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              statusFilter === s.id
                ? "bg-emerald-600 text-white shadow-emerald"
                : "bg-white text-forest-900 border border-emerald-100 hover:bg-forest-50"
            }`}
          >
            <span>{s.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                statusFilter === s.id ? "bg-emerald-700 text-white" : "bg-emerald-50 text-emerald-900"
              }`}
            >
              {s.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Date Filter Row */}
      <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-card grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Reference (SSAV-...), Patient Name, or Phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-emerald-200 bg-white text-forest-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-200 bg-white text-forest-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {dateFilter && (
            <button
              onClick={() => setDateFilter("")}
              className="text-xs text-rose-600 font-bold px-2 whitespace-nowrap"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Appointments List / Table */}
      <div className="bg-white rounded-3xl border-2 border-emerald-100 shadow-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-forest-700 text-xs font-bold">
            No appointment records found matching the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-forest-950">
              <thead className="bg-forest-50/70 border-b border-emerald-100 uppercase tracking-wider text-[11px] text-forest-900 font-bold">
                <tr>
                  <th className="px-5 py-4">Reference & Patient</th>
                  <th className="px-4 py-4">Service</th>
                  <th className="px-4 py-4">Date & Slot</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Notes / Patient Message</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-50">
                {filtered.map((apt) => {
                  const whatsappUrl = buildWhatsAppLink(
                    apt.phone,
                    `Namaste ${apt.patient_name}, this is Sree Sanjeevani Ayurvedha Vaidyalayam, Nellore regarding appointment ref #${apt.reference_no} for ${apt.service_name} on ${formatDate(apt.requested_date)} at ${apt.requested_time_slot}.`
                  );

                  return (
                    <tr key={apt.id} className="hover:bg-forest-50/40 transition-colors">
                      {/* Patient info */}
                      <td className="px-5 py-4 align-top">
                        <div className="font-bold text-sm text-forest-950">
                          {apt.patient_name}
                        </div>
                        <div className="font-mono text-[11px] text-emerald-800 font-bold">
                          #{apt.reference_no}
                        </div>
                        <div className="text-forest-700 mt-1 flex items-center gap-1 font-medium">
                          <Phone className="w-3 h-3 text-emerald-600" />
                          <span>{apt.phone}</span>
                        </div>
                        {apt.email && (
                          <div className="text-forest-600 text-[10px] truncate max-w-[150px]">
                            {apt.email}
                          </div>
                        )}
                      </td>

                      {/* Service */}
                      <td className="px-4 py-4 align-top">
                        <div className="font-bold text-forest-950">
                          {apt.service_name}
                        </div>
                        {apt.consultation_mode === "online_video" ? (
                          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-turmeric-100 text-earth-800 border border-turmeric-300 text-[10px] font-bold">
                            Online • {apt.online_platform || "Google Meet"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-forest-50 text-forest-700 border border-forest-200 text-[10px] font-semibold">
                            In-Clinic
                          </span>
                        )}
                      </td>

                      {/* Date & Time */}
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <div className="font-bold text-forest-950">
                          {formatDate(apt.requested_date)}
                        </div>
                        <div className="text-emerald-800 font-semibold">
                          {apt.requested_time_slot}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4 align-top">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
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
                      </td>

                      {/* Message / Notes */}
                      <td className="px-4 py-4 align-top max-w-xs">
                        {apt.non_sensitive_message && (
                          <div className="text-forest-800 italic text-[11px] bg-forest-50 p-2 rounded-xl border border-emerald-100 mb-1">
                            &ldquo;{apt.non_sensitive_message}&rdquo;
                          </div>
                        )}
                        {apt.admin_notes ? (
                          <div className="text-forest-950 text-[11px] font-medium bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                            <strong>Admin Note:</strong> {apt.admin_notes}
                          </div>
                        ) : (
                          <button
                            onClick={() => openActionModal(apt, "notes")}
                            className="text-[11px] text-emerald-700 hover:text-emerald-900 font-bold underline"
                          >
                            + Add note
                          </button>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 align-top text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* WhatsApp shortcut */}
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                            title="Chat with Patient"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>

                          {/* Confirm */}
                          {apt.status !== "confirmed" && (
                            <button
                              onClick={() => openActionModal(apt, "confirm")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs transition-colors"
                            >
                              Confirm
                            </button>
                          )}

                          {/* Reschedule */}
                          <button
                            onClick={() => openActionModal(apt, "reschedule")}
                            className="px-2.5 py-1 rounded-lg bg-forest-50 hover:bg-forest-100 text-forest-950 border border-emerald-200 font-bold text-[11px] transition-colors"
                          >
                            Reschedule
                          </button>

                          {/* Cancel */}
                          {apt.status !== "cancelled" && (
                            <button
                              onClick={() => openActionModal(apt, "cancel")}
                              className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Action / Reschedule Modal */}
      {modalOpen && selectedAppointment && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border-2 border-emerald-100 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
              <h3 className="text-lg font-extrabold font-heading text-forest-950 capitalize">
                {modalAction === "confirm"
                  ? "Confirm Appointment Slot"
                  : modalAction === "reschedule"
                  ? "Reschedule Appointment"
                  : modalAction === "cancel"
                  ? "Cancel Appointment"
                  : "Update Administrative Notes"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-forest-50 text-forest-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-forest-800 space-y-1">
              <div>
                <strong>Patient:</strong> {selectedAppointment.patient_name} ({selectedAppointment.phone})
              </div>
              <div>
                <strong>Service:</strong> {selectedAppointment.service_name}
              </div>
              <div>
                <strong>Reference:</strong> {selectedAppointment.reference_no}
              </div>
            </div>

            {/* Reschedule Fields */}
            {modalAction === "reschedule" && (
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-forest-950 mb-1">
                    New Appointment Date:
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={rescheduleDate}
                    onChange={(e) => setRescheduleDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest-950 mb-1">
                    New Time Slot:
                  </label>
                  <select
                    value={rescheduleSlot}
                    onChange={(e) => setRescheduleSlot(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-200 bg-white"
                  >
                    {STANDARD_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Admin Notes */}
            <div>
              <label className="block text-xs font-bold text-forest-950 mb-1">
                Admin Notes (Internal / Patient advice record):
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Confirmed with patient over phone. Advised to arrive 10 min early."
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-200 bg-white text-forest-950"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-emerald-100">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-forest-50 hover:bg-forest-100 text-forest-900 text-xs font-bold"
              >
                Close
              </button>
              <button
                type="button"
                disabled={loadingAction}
                onClick={handleExecuteAction}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-emerald"
              >
                {loadingAction ? "Updating..." : "Save & Update"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
