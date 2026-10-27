"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, Navigation, ExternalLink, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinicStore } from "@/lib/store";
import { ClinicOpeningHours, ClinicSettings } from "@/lib/types";
import { buildWhatsAppLink } from "@/lib/utils";

export default function LocationHoursSection() {
  const { t } = useLanguage();
  const [hours, setHours] = useState<ClinicOpeningHours[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    async function load() {
      const [hoursData, settingsData] = await Promise.all([
        clinicStore.getOpeningHours(),
        clinicStore.getSettings(),
      ]);
      setHours(hoursData);
      setSettings(settingsData);

      // Simple calculation of current open state (Indian Timezone UTC+5:30)
      const now = new Date();
      // UTC to IST (+5.5 hrs)
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
      const istTime = new Date(utcTime + 3600000 * 5.5);
      const currentDay = istTime.getDay(); // 0 is Sunday
      const currentHour = istTime.getHours();
      const currentMinute = istTime.getMinutes();
      const currentTotalMin = currentHour * 60 + currentMinute;

      const todaySchedule = hoursData.find((h) => h.day_of_week === currentDay);
      if (todaySchedule && !todaySchedule.is_closed) {
        // Morning window: 9:00 - 13:00 (540 - 780 min)
        const isMorning = currentTotalMin >= 9 * 60 && currentTotalMin < 13 * 60;
        // Evening window: 17:00 - 20:30 (1020 - 1230 min)
        const isEvening =
          todaySchedule.evening_open &&
          currentTotalMin >= 17 * 60 &&
          currentTotalMin < 20 * 60 + 30;

        setIsOpenNow(Boolean(isMorning || isEvening));
      }
    }
    load();
  }, []);

  const whatsappUrl = buildWhatsAppLink(
    settings?.whatsapp_number || "919440285678",
    "Hello Dr. Jamal Khan, I am inquiring about clinic directions and consultation timings in Nellore."
  );

  return (
    <section className="py-20 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Hours & Status */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 border border-forest-200 text-forest-800 text-xs font-semibold mb-3">
                <Clock className="w-3.5 h-3.5 text-forest-600" />
                <span>Clinic Schedule & Timings</span>
              </div>
              <h2 className="text-3xl font-bold font-heading text-forest-900">
                Opening Hours in Nellore
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    isOpenNow
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      : "bg-amber-100 text-amber-900 border border-amber-300"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isOpenNow ? "bg-emerald-600 animate-pulse" : "bg-amber-600"
                    }`}
                  />
                  <span>{isOpenNow ? "Clinic Open Now" : "Currently Closed (Consulting Hours Apply)"}</span>
                </span>
                <span className="text-xs text-forest-700">Indian Standard Time (IST)</span>
              </div>
            </div>

            {/* Operating Hours Table */}
            <div className="bg-white rounded-2xl border border-ivory-300 shadow-sm overflow-hidden">
              <div className="divide-y divide-ivory-200">
                {hours.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 sm:px-5 flex items-center justify-between text-xs sm:text-sm hover:bg-ivory-50 transition-colors"
                  >
                    <span className="font-semibold text-forest-900 w-28">
                      {item.day_name}
                    </span>
                    <div className="text-right text-forest-800 font-medium">
                      {item.is_closed ? (
                        <span className="text-rose-600 font-bold">Closed</span>
                      ) : (
                        <div>
                          <span>{item.morning_open} – {item.morning_close}</span>
                          {item.evening_open ? (
                            <span className="text-sage-700 block text-xs">
                              & {item.evening_open} – {item.evening_close}
                            </span>
                          ) : (
                            <span className="text-amber-700 block text-[11px]">
                              (Morning Only)
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sage-50 border border-sage-200 text-xs text-forest-800">
              <strong>Notice:</strong> Prior appointment is recommended to ensure Dr. Jamal Khan is available and to eliminate waiting times.
            </div>
          </div>

          {/* Right Column: Address, Map & Direct Reach */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-ivory-300 shadow-card space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sage-800">
                  Location & Contact
                </span>
                <h3 className="text-2xl font-bold font-heading text-forest-900 mt-1">
                  Sree Sanjeevani Ayurvedha Vaidyalayam
                </h3>
              </div>

              {/* Address Box */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                <MapPin className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
                <div className="text-sm text-forest-900 leading-relaxed">
                  <div className="font-bold">Nellore Clinic:</div>
                  <div>Trunk Road, Opposite Children&apos;s Park, Near Old Bus Stand,</div>
                  <div>Nellore, Andhra Pradesh 524001, India</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+919440285678"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Call: +91 94402 85678</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              {/* Google Maps Directions */}
              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nellore+Trunk+Road+Andhra+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl border border-forest-600 text-forest-800 hover:bg-forest-50 transition-colors text-sm font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <Navigation className="w-4 h-4 text-forest-600" />
                    <span>Get Google Maps Directions</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-forest-500" />
                </a>
              </div>

              <div className="pt-4 border-t border-ivory-200 text-center">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-colors"
                >
                  <Calendar className="w-4 h-4 text-forest-950" />
                  <span>Schedule Consultation Appointment</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
