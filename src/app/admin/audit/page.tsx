"use client";

import React, { useState, useEffect } from "react";
import { AuditEvent } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { History, Shield, Clock, Search, Filter } from "lucide-react";

export default function AdminAuditPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function load() {
      const data = await clinicStore.getAuditEvents();
      setEvents(data);
    }
    load();
  }, []);

  const filtered = events.filter(
    (e) =>
      e.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.entity_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.entity_id && e.entity_id.toLowerCase().includes(searchQuery.toLowerCase())) ||
      e.admin_email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-forest-900">
            Administrative Audit Log
          </h2>
          <p className="text-xs text-forest-600 mt-1">
            Immutable tracking of clinical schedule adjustments, appointment status transitions, and setting changes.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-forest-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search audit trail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-ivory-300 bg-white text-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>
      </div>

      <div className="bg-white rounded-card border border-ivory-300 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-forest-700 text-xs">
            No audit records found.
          </div>
        ) : (
          <table className="w-full text-left text-xs text-forest-900">
            <thead className="bg-ivory-100 border-b border-ivory-300 uppercase tracking-wider text-[11px] text-forest-800 font-bold">
              <tr>
                <th className="px-5 py-4">Timestamp (IST)</th>
                <th className="px-4 py-4">Action</th>
                <th className="px-4 py-4">Entity</th>
                <th className="px-4 py-4">Admin User</th>
                <th className="px-5 py-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {filtered.map((evt) => (
                <tr key={evt.id} className="hover:bg-ivory-50/70 transition-colors">
                  <td className="px-5 py-4 whitespace-nowrap text-sage-800 font-mono text-[11px]">
                    {new Date(evt.created_at).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </td>

                  <td className="px-4 py-4">
                    <span className="font-mono font-bold text-[11px] text-forest-900 bg-ivory-100 px-2 py-0.5 rounded border border-ivory-300">
                      {evt.action}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="font-semibold text-forest-900">{evt.entity_type}</div>
                    {evt.entity_id && (
                      <div className="text-[10px] text-sage-700 font-mono">#{evt.entity_id}</div>
                    )}
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-forest-700">{evt.admin_email}</span>
                  </td>

                  <td className="px-5 py-4 max-w-xs">
                    <pre className="text-[10px] bg-ivory-50 p-2 rounded-lg border border-ivory-200 font-mono overflow-x-auto text-forest-800">
                      {JSON.stringify(evt.details, null, 1)}
                    </pre>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
