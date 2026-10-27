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

      const now = new Date();
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
      const istTime = new Date(utcTime + 3600000 * 5.5);
      const currentDay = istTime.getDay();
      const currentHour = istTime.getHours();
      const currentMinute = istTime.getMinutes();
      const currentTotalMin = currentHour * 60 + currentMinute;

      const todaySchedule = hoursData.find((h) => h.day_of_week === currentDay);
      if (todaySchedule && !todaySchedule.is_closed) {
        const isMorning = currentTotalMin >= 9 * 60 && currentTotalMin < 13 * 60;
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
    <section className="py-20 bg-white border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Hours & Status */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Clinic Schedule & Timings</span>
              </div>
              <h2 className="text-3xl font-extrabold font-heading text-forest-950">
                Opening Hours in Nellore
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold ${
                    isOpenNow
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      : "bg-amber-100 text-amber-900 border border-amber-300"
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isOpenNow ? "bg-emerald-600 animate-pulse" : "bg-amber-600"
                    }`}
                  />
                  <span>{isOpenNow ? "Clinic Open Now" : "Currently Closed (Consulting Hours Apply)"}</span>
                </span>
                <span className="text-xs text-forest-700 font-medium">Indian Standard Time (IST)</span>
              </div>
            </div>

            {/* Operating Hours Table */}
            <div className="bg-white rounded-3xl border border-emerald-100 shadow-card overflow-hidden">
              <div className="divide-y divide-emerald-50">
                {hours.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:px-6 flex items-center justify-between text-xs sm:text-sm hover:bg-forest-50/50 transition-colors"
                  >
                    <span className="font-bold text-forest-950 w-28">
                      {item.day_name}
                    </span>
                    <div className="text-right text-forest-900 font-medium">
                      {item.is_closed ? (
                        <span className="text-rose-600 font-bold">Closed</span>
                      ) : (
                        <div>
                          <span className="font-semibold">{item.morning_open} – {item.morning_close}</span>
                          {item.evening_open ? (
                            <span className="text-emerald-800 block text-xs font-semibold">
                              & {item.evening_open} – {item.evening_close}
                            </span>
                          ) : (
                            <span className="text-amber-800 block text-[11px] font-semibold">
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

            <div className="p-4 rounded-2xl bg-forest-50 border border-emerald-100 text-xs text-forest-900">
              <strong className="text-forest-950">Notice:</strong> Prior appointment is recommended to ensure Dr. Jamal Khan is available and to eliminate waiting times.
            </div>
          </div>

          {/* Right Column: Address, Map & Direct Reach */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-card space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Location & Contact
                </span>
                <h3 className="text-2xl font-bold font-heading text-forest-950 mt-1">
                  Sree Sanjeevani Ayurvedha Vaidyalayam
                </h3>
              </div>

              {/* Address Box */}
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-forest-50 border border-emerald-100">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm text-forest-900 leading-relaxed">
                  <div className="font-bold text-forest-950">Nellore Clinic:</div>
                  <div>Trunk Road, Opposite Children&apos;s Park, Near Old Bus Stand,</div>
                  <div>Nellore, Andhra Pradesh 524001, India</div>
                </div>
              </div>

              {/* Action Buttons: Green and White Combination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+919440285678"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-900 hover:bg-forest-950 text-white font-bold text-sm transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call: +91 94402 85678</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors shadow-emerald"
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
                  className="flex items-center justify-between p-4 rounded-2xl border-2 border-emerald-200 text-forest-900 hover:bg-forest-50 transition-colors text-sm font-bold"
                >
                  <div className="flex items-center gap-2.5">
                    <Navigation className="w-4 h-4 text-emerald-600" />
                    <span>Get Google Maps Directions</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-600" />
                </a>
              </div>

              <div className="pt-4 border-t border-emerald-100 text-center">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald hover:shadow-lg transition-all"
                >
                  <Calendar className="w-4 h-4 text-emerald-200" />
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
