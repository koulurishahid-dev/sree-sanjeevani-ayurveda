"use client";

import React, { useState, useEffect } from "react";
import { ClinicOpeningHours, ClinicSettings, ClinicHoliday } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { Settings, Clock, Phone, MapPin, Save, CheckCircle2, CalendarOff, Trash2, Plus } from "lucide-react";

export default function AdminSettingsPage() {
  const [hours, setHours] = useState<ClinicOpeningHours[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [holidays, setHolidays] = useState<ClinicHoliday[]>([]);
  const [newHolidayDate, setNewHolidayDate] = useState("");
  const [newHolidayTitle, setNewHolidayTitle] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const [hData, sData, holData] = await Promise.all([
        clinicStore.getOpeningHours(),
        clinicStore.getSettings(),
        clinicStore.getHolidays(),
      ]);
      setHours(hData);
      setSettings(sData);
      setHolidays(holData);
    }
    load();
  }, []);

  const handleAddHoliday = async () => {
    if (!newHolidayDate) return;
    const updated = await clinicStore.addHoliday(newHolidayDate, newHolidayTitle || "Doctor Leave");
    setHolidays(updated);
    setNewHolidayDate("");
    setNewHolidayTitle("");
  };

  const handleRemoveHoliday = async (id: string) => {
    const updated = await clinicStore.removeHoliday(id);
    setHolidays(updated);
  };

  const handleHourChange = (index: number, field: keyof ClinicOpeningHours, value: any) => {
    const updated = [...hours];
    updated[index] = { ...updated[index], [field]: value };
    setHours(updated);
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setLoading(true);

    await Promise.all([
      clinicStore.updateSettings(settings),
      clinicStore.updateOpeningHours(hours),
    ]);

    setLoading(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  if (!settings) {
    return <div className="text-center py-12 text-forest-700">Loading settings...</div>;
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-forest-900">
            Clinic Timings & Contact Configuration
          </h2>
          <p className="text-xs text-forest-600 mt-1">
            Update official opening schedules, consultation contact phone, WhatsApp link, and Nellore address.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSaveAll} className="space-y-8">
        {/* Contact Information */}
        <div className="bg-white p-6 sm:p-8 rounded-card border border-ivory-300 shadow-sm space-y-6">
          <h3 className="text-base font-bold font-heading text-forest-900 flex items-center gap-2 pb-2 border-b border-ivory-200">
            <Phone className="w-4 h-4 text-forest-600" />
            <span>Public Contact Details</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-forest-900 mb-1">Clinic Name</label>
              <input
                type="text"
                value={settings.clinic_name}
                onChange={(e) => setSettings({ ...settings, clinic_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 mb-1">Chief Physician Name</label>
              <input
                type="text"
                value={settings.doctor_name}
                onChange={(e) => setSettings({ ...settings, doctor_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 mb-1">Phone Number (Call Now)</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 mb-1">WhatsApp Number (e.g. 917075649399)</label>
              <input
                type="text"
                value={settings.whatsapp_number}
                onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900 font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 mb-1">Contact Email</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 mb-1">Clinic Address (Nellore)</label>
              <input
                type="text"
                value={settings.address_line}
                onChange={(e) => setSettings({ ...settings, address_line: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 mb-1 text-xs">
              Consultation Fee Note / Policy Notice
            </label>
            <input
              type="text"
              value={settings.consultation_fee_note}
              onChange={(e) => setSettings({ ...settings, consultation_fee_note: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-xs text-forest-900"
            />
          </div>
        </div>

        {/* Operating Hours by Day */}
        <div className="bg-white p-6 sm:p-8 rounded-card border border-ivory-300 shadow-sm space-y-6">
          <h3 className="text-base font-bold font-heading text-forest-900 flex items-center gap-2 pb-2 border-b border-ivory-200">
            <Clock className="w-4 h-4 text-forest-600" />
            <span>Weekly Consulting Schedule</span>
          </h3>

          <div className="space-y-3">
            {hours.map((day, idx) => (
              <div
                key={day.id}
                className="p-4 rounded-2xl bg-ivory-50/60 border border-ivory-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs"
              >
                <div className="sm:col-span-3 font-bold text-sm text-forest-900 flex items-center gap-2">
                  <span>{day.day_name}</span>
                </div>

                <div className="sm:col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`closed_${day.id}`}
                    checked={day.is_closed}
                    onChange={(e) => handleHourChange(idx, "is_closed", e.target.checked)}
                    className="rounded text-forest-600 focus:ring-gold-400"
                  />
                  <label htmlFor={`closed_${day.id}`} className="font-semibold text-rose-700">
                    Day Off / Closed
                  </label>
                </div>

                {!day.is_closed ? (
                  <>
                    <div className="sm:col-span-3 flex items-center gap-1.5">
                      <span className="text-[11px] text-sage-800">Morning:</span>
                      <input
                        type="time"
                        value={day.morning_open}
                        onChange={(e) => handleHourChange(idx, "morning_open", e.target.value)}
                        className="px-2 py-1 rounded-lg border border-ivory-300 bg-white"
                      />
                      <span>–</span>
                      <input
                        type="time"
                        value={day.morning_close}
                        onChange={(e) => handleHourChange(idx, "morning_close", e.target.value)}
                        className="px-2 py-1 rounded-lg border border-ivory-300 bg-white"
                      />
                    </div>

                    <div className="sm:col-span-4 flex items-center gap-1.5">
                      <span className="text-[11px] text-sage-800">Evening:</span>
                      <input
                        type="time"
                        value={day.evening_open || ""}
                        onChange={(e) => handleHourChange(idx, "evening_open", e.target.value || null)}
                        className="px-2 py-1 rounded-lg border border-ivory-300 bg-white"
                      />
                      <span>–</span>
                      <input
                        type="time"
                        value={day.evening_close || ""}
                        onChange={(e) => handleHourChange(idx, "evening_close", e.target.value || null)}
                        className="px-2 py-1 rounded-lg border border-ivory-300 bg-white"
                      />
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-7 text-xs text-rose-600 font-bold italic">
                    Clinic is closed on this day.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Holidays & Doctor Leave */}
        <div className="bg-white p-6 sm:p-8 rounded-card border border-ivory-300 shadow-sm space-y-5">
          <h3 className="text-base font-bold font-heading text-forest-900 flex items-center gap-2 pb-2 border-b border-ivory-200">
            <CalendarOff className="w-4 h-4 text-forest-600" />
            <span>Block Holidays &amp; Doctor Leave</span>
          </h3>
          <p className="text-xs text-forest-700">
            Blocked dates are hidden immediately from the patient booking screen.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="date"
              value={newHolidayDate}
              onChange={(e) => setNewHolidayDate(e.target.value)}
              className="px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-xs text-forest-900"
            />
            <input
              type="text"
              placeholder="Reason (e.g. Festival, Doctor Leave)"
              value={newHolidayTitle}
              onChange={(e) => setNewHolidayTitle(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-xs text-forest-900"
            />
            <button
              type="button"
              onClick={handleAddHoliday}
              disabled={!newHolidayDate}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-forest-900 text-white text-xs font-semibold disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Block Date</span>
            </button>
          </div>

          {holidays.length === 0 ? (
            <p className="text-xs text-forest-600 italic">No blocked dates scheduled.</p>
          ) : (
            <div className="divide-y divide-ivory-200 border border-ivory-200 rounded-2xl overflow-hidden">
              {holidays.map((h) => (
                <div key={h.id} className="flex items-center justify-between px-4 py-2.5 text-xs bg-ivory-50/50">
                  <div>
                    <span className="font-bold text-forest-900">{h.holiday_date}</span>
                    <span className="text-forest-700 ml-2">— {h.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveHoliday(h.id)}
                    className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50"
                    title="Remove blocked date"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Slot Length */}
        <div className="bg-white p-6 rounded-card border border-ivory-300 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-forest-900">Default Slot Length</h3>
            <p className="text-xs text-forest-600">Applies live to all days on the patient booking screen.</p>
          </div>
          <select
            value={hours[0]?.slot_interval_minutes || 30}
            onChange={(e) => {
              const val = Number(e.target.value);
              setHours(hours.map((h) => ({ ...h, slot_interval_minutes: val })));
            }}
            className="px-4 py-2 rounded-xl border border-ivory-300 bg-ivory-50 text-xs font-bold text-forest-900"
          >
            {[15, 20, 30, 45, 60].map((m) => (
              <option key={m} value={m}>
                {m} minutes per slot
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-600 hover:bg-forest-700 text-ivory-50 font-bold text-sm shadow-md transition-colors"
          >
            <Save className="w-4 h-4 text-gold-400" />
            <span>{loading ? "Saving Settings..." : "Save All Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
