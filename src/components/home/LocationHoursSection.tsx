"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, Navigation, ExternalLink, Calendar } from "lucide-react";
import { clinicStore } from "@/lib/store";
import { ClinicOpeningHours, ClinicSettings } from "@/lib/types";
import { buildWhatsAppLink } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function LocationHoursSection() {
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
      const currentTotalMin = istTime.getHours() * 60 + istTime.getMinutes();

      const todaySchedule = hoursData.find((h) => h.day_of_week === currentDay);
      if (todaySchedule && !todaySchedule.is_closed) {
        const closeMin = currentDay === 0 ? 22 * 60 + 30 : 22 * 60;
        setIsOpenNow(currentTotalMin >= 9 * 60 && currentTotalMin < closeMin);
      }
    }
    load();
  }, []);

  const whatsappUrl = buildWhatsAppLink(
    settings?.whatsapp_number || "917075649399",
    "Hello Dr. Khaja Mastan, I am inquiring about clinic directions and consultation timings in Nellore."
  );

  return (
    <section className="py-12 sm:py-20 bg-ivory border-b border-ivory-300">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Hours & Friendly Status Chip */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ivory-300 text-forest-900 text-sm font-semibold mb-3">
                <Clock className="w-4 h-4 text-turmeric-600" />
                <span>Clinic Schedule &amp; Timings</span>
              </div>
              <h2 className="font-heading font-semibold text-ink-heading">
                Opening Hours in Nellore
              </h2>
              <p className="text-sm text-ink-body mt-1">
                Listed as <strong className="text-ink-heading">Open 24 Hours</strong> on Google Maps · Please call ahead to confirm doctor availability.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {isOpenNow ? (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-forest-50 text-forest-900 border border-forest-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-forest-900 animate-pulse" />
                    <span>OPD Open now · Call ahead to confirm</span>
                  </span>
                ) : (
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-turmeric-50 text-ink-heading border border-turmeric-300 hover:bg-turmeric-100 transition-colors"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-turmeric-600" />
                    <span>OPD Closed · Opens 9:00 AM · Book a slot</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="bg-white rounded-card border border-ivory-300 shadow-card overflow-hidden">
              <div className="divide-y divide-ivory-200">
                <div className="p-4 sm:px-6 flex items-center justify-between text-sm hover:bg-ivory-100/60 transition-colors">
                  <span className="font-semibold text-ink-heading">Monday – Saturday</span>
                  <span className="text-right text-ink-body font-medium">9:00 AM – 10:00 PM (OPD)</span>
                </div>
                <div className="p-4 sm:px-6 flex items-center justify-between text-sm hover:bg-ivory-100/60 transition-colors">
                  <span className="font-semibold text-ink-heading">Sunday</span>
                  <span className="text-right text-ink-body font-medium">9:00 AM – 10:30 PM (OPD)</span>
                </div>
                <div className="p-4 sm:px-6 flex items-center justify-between text-sm bg-ivory-100/60">
                  <span className="font-semibold text-ink-heading">Google Maps Listing</span>
                  <span className="text-right text-forest-900 font-semibold">Open 24 Hours</span>
                </div>
                <div className="p-4 sm:px-6 flex items-center justify-between text-sm bg-ivory-100/40">
                  <span className="font-semibold text-ink-heading">Amenities &amp; Payment</span>
                  <span className="text-right text-ink-body font-medium">On-site parking · Cash accepted</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Address, Map & Direct Reach */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="bg-white p-6 sm:p-8 rounded-card border border-ivory-300 shadow-card space-y-5">
              <div>
                <span className="text-sm font-semibold text-forest-900">
                  Location &amp; Contact
                </span>
                <h3 className="text-2xl font-heading font-semibold text-ink-heading mt-1">
                  Sree Sanjeevani Ayurveda Vaidyasala
                </h3>
                <p className="text-xs text-ink-body mt-0.5">
                  Also listed as Sree Sanjeevani Ayurveda Vaidyalayam · Est. 2008
                </p>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-ivory-100 border border-ivory-300">
                <MapPin className="w-5 h-5 text-forest-900 shrink-0 mt-1" />
                <div className="text-sm sm:text-base text-ink-body leading-relaxed">
                  <div className="font-semibold text-ink-heading">James Garden, Nellore</div>
                  <div>Door No. 15/02/12, Beside Navata Transport, Opposite Ward Sachivalayam,</div>
                  <div>Near Atmakur Bus Stand, Ramamurthy Nagar,</div>
                  <div>Nellore, Andhra Pradesh 524001</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+917075649399"
                  className="btn-lift min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm"
                >
                  <Phone className="w-4 h-4 text-turmeric-400" />
                  <span>+91 70756 49399</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-turmeric-500 hover:bg-turmeric-400 text-forest-950 font-semibold text-sm shadow-turmeric"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurveda+Vaidyalayam+Beside+Navata+Transport+James+Garden+Nellore"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl border border-ivory-300 text-ink-heading hover:bg-ivory-100 transition-colors text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Navigation className="w-4 h-4 text-forest-900" />
                  <span>Get Google Maps Directions</span>
                </span>
                <ExternalLink className="w-4 h-4 text-forest-900" />
              </a>

              <a
                href="https://www.justdial.com/Nellore/Sree-Sanjeevani-Ayurveda-Vaidyalayam-Beside-Navatha-Transport-Nellore-Bazar/9999PX861-X861-220415115613-L3C2_BZDET"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl border border-turmeric-300 bg-turmeric-50/60 text-ink-heading hover:bg-turmeric-50 transition-colors text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <span>⭐ 4.9/5 Rated on Justdial (97+ Reviews)</span>
                </span>
                <ExternalLink className="w-4 h-4 text-turmeric-700" />
              </a>

              <div className="pt-2 border-t border-ivory-200">
                <Link
                  href="/book"
                  className="btn-lift min-h-[48px] inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-forest-900 hover:bg-terracotta-500 text-white font-semibold text-sm shadow-emerald"
                >
                  <Calendar className="w-4 h-4 text-turmeric-400" />
                  <span>Schedule Consultation Appointment</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
