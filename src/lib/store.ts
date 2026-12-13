import {
  AppointmentRequest,
  Service,
  ClinicOpeningHours,
  ClinicSettings,
  BlogPost,
  VideoResource,
  Testimonial,
  AuditEvent,
  AppointmentStatus,
  ConsultationMode,
  OnlinePlatform,
} from "./types";
import { initialServices } from "@/data/servicesData";
import { defaultClinicSettings, defaultOpeningHours } from "@/data/clinicData";
import { initialBlogPosts } from "@/data/blogData";
import { initialVideoResources } from "@/data/videoData";
import { initialTestimonials } from "@/data/testimonialsData";
import { generateBookingReference } from "./utils";
import { supabase, isSupabaseConfigured } from "./supabase";

const STORAGE_KEYS = {
  APPOINTMENTS: "ssav_appointments_v1",
  SERVICES: "ssav_services_v1",
  SETTINGS: "ssav_settings_v1",
  HOURS: "ssav_hours_v1",
  BLOG: "ssav_blog_v1",
  VIDEOS: "ssav_videos_v1",
  TESTIMONIALS: "ssav_testimonials_v1",
  AUDIT: "ssav_audit_v1",
  AUTH_USER: "ssav_admin_session_v1",
};

// Seed appointments for initial demonstration
const initialAppointments: AppointmentRequest[] = [
  {
    id: "apt-101",
    reference_no: "SSAV-20261025-4129",
    patient_name: "K. Venkateswarlu",
    phone: "+91 98480 12345",
    email: "k.venkat@example.com",
    service_id: "srv-1",
    service_name: "Kerala Panchakarma Chikitsa",
    requested_date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    requested_time_slot: "10:00 AM - 10:30 AM",
    non_sensitive_message: "Seeking evaluation for chronic knee joint stiffness.",
    status: "confirmed",
    admin_notes: "Confirmed by reception. Patient notified via SMS.",
    consent_obtained: true,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "apt-102",
    reference_no: "SSAV-20261026-8841",
    patient_name: "P. Anitha Devi",
    phone: "+91 94401 56789",
    email: "anitha.p@example.com",
    service_id: "srv-2",
    service_name: "Shirodhara (Mind & Sleep Therapy)",
    requested_date: new Date(Date.now() + 172800000).toISOString().split("T")[0],
    requested_time_slot: "05:00 PM - 05:30 PM",
    non_sensitive_message: "Consultation regarding persistent insomnia and tension.",
    status: "pending",
    admin_notes: "",
    consent_obtained: true,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "apt-103",
    reference_no: "SSAV-20261024-1102",
    patient_name: "M. Subrahmanyam",
    phone: "+91 99890 33445",
    email: "",
    service_id: "srv-5",
    service_name: "Kati Vasti & Greeva Vasti (Spine Care)",
    requested_date: new Date().toISOString().split("T")[0],
    requested_time_slot: "11:30 AM - 12:00 PM",
    non_sensitive_message: "Desk posture cervical stiffness.",
    status: "confirmed",
    admin_notes: "Advised to bring previous X-Ray reports.",
    consent_obtained: true,
    created_at: new Date(Date.now() - 259200000).toISOString(),
    updated_at: new Date(Date.now() - 1200000).toISOString(),
  },
];

// Helper to safely read from localStorage
function getStorageItem<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err);
    return defaultValue;
  }
}

// Helper to safely write to localStorage
function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error writing ${key} to localStorage:`, err);
  }
}

export const clinicStore = {
  // 1. Appointments
  async getAppointments(): Promise<AppointmentRequest[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from("appointment_requests")
          .select("*")
          .order("created_at", { ascending: false });
        if (!error && data) return data as AppointmentRequest[];
      } catch (err) {
        console.warn("Supabase fetch failed, falling back to local store:", err);
      }
    }
    return getStorageItem<AppointmentRequest[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
  },

  async createAppointment(input: {
    patient_name: string;
    phone: string;
    email?: string;
    service_id: string;
    service_name?: string;
    requested_date: string;
    requested_time_slot: string;
    consultation_mode?: ConsultationMode;
    online_platform?: OnlinePlatform;
    non_sensitive_message?: string;
    consent_obtained: boolean;
  }): Promise<{ success: boolean; appointment?: AppointmentRequest; error?: string }> {
    const all = await this.getAppointments();

    // Prevent duplicate bookings from same phone on same date & time slot
    const duplicate = all.find(
      (a) =>
        a.requested_date === input.requested_date &&
        a.requested_time_slot === input.requested_time_slot &&
        a.phone.replace(/[^0-9]/g, "") === input.phone.replace(/[^0-9]/g, "") &&
        a.status !== "cancelled"
    );

    if (duplicate) {
      return {
        success: false,
        error: "An appointment request with this phone number and time slot already exists.",
      };
    }

    // Prevent slot double booking limit (maximum 2 patients per 30-min slot)
    const slotCount = all.filter(
      (a) =>
        a.requested_date === input.requested_date &&
        a.requested_time_slot === input.requested_time_slot &&
        a.status !== "cancelled"
    ).length;

    if (slotCount >= 2) {
      return {
        success: false,
        error: "This time slot has reached its maximum appointment capacity. Please select an alternate time.",
      };
    }

    const newAppointment: AppointmentRequest = {
      id: "apt-" + Math.random().toString(36).substring(2, 9),
      reference_no: generateBookingReference(),
      patient_name: input.patient_name.trim(),
      phone: input.phone.trim(),
      email: input.email?.trim() || undefined,
      service_id: input.service_id,
      service_name: input.service_name || "Classical Ayurvedic Consultation",
      requested_date: input.requested_date,
      requested_time_slot: input.requested_time_slot,
      consultation_mode: input.consultation_mode || "in_clinic",
      online_platform: input.consultation_mode === "online_video" ? (input.online_platform || "Google Meet") : undefined,
      non_sensitive_message: input.non_sensitive_message?.trim() || undefined,
      status: "pending",
      admin_notes: "",
      consent_obtained: input.consent_obtained,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from("appointment_requests")
          .insert([newAppointment])
          .select()
          .single();
        if (!error && data) {
          return { success: true, appointment: data as AppointmentRequest };
        }
      } catch (err) {
        console.warn("Supabase insert error, persisting locally:", err);
      }
    }

    const updated = [newAppointment, ...all];
    setStorageItem(STORAGE_KEYS.APPOINTMENTS, updated);
    return { success: true, appointment: newAppointment };
  },

  async updateAppointmentStatus(
    id: string,
    status: AppointmentStatus,
    adminNotes?: string,
    rescheduledDate?: string,
    rescheduledSlot?: string,
    adminEmail: string = "admin@sreesanjeevani.com"
  ): Promise<boolean> {
    const all = await this.getAppointments();
    const index = all.findIndex((a) => a.id === id);
    if (index === -1) return false;

    const previous = all[index];
    const updatedAppointment: AppointmentRequest = {
      ...previous,
      status,
      admin_notes: adminNotes !== undefined ? adminNotes : previous.admin_notes,
      requested_date: rescheduledDate || previous.requested_date,
      requested_time_slot: rescheduledSlot || previous.requested_time_slot,
      updated_at: new Date().toISOString(),
    };

    all[index] = updatedAppointment;
    setStorageItem(STORAGE_KEYS.APPOINTMENTS, all);

    // Record audit event
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: `APPOINTMENT_${status.toUpperCase()}`,
      entity_type: "Appointment",
      entity_id: updatedAppointment.reference_no,
      details: {
        previousStatus: previous.status,
        newStatus: status,
        rescheduledDate,
        rescheduledSlot,
        adminNotes,
      },
    });

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from("appointment_requests")
          .update(updatedAppointment)
          .eq("id", id);
      } catch (err) {
        console.warn("Supabase update error:", err);
      }
    }

    return true;
  },

  // 2. Services
  async getServices(): Promise<Service[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from("services")
          .select("*")
          .order("display_order", { ascending: true });
        if (!error && data && data.length > 0) return data as Service[];
      } catch (err) {
        console.warn("Supabase services error:", err);
      }
    }
    return getStorageItem<Service[]>(STORAGE_KEYS.SERVICES, initialServices);
  },

  async saveService(service: Service, adminEmail = "admin@sreesanjeevani.com"): Promise<boolean> {
    const all = await this.getServices();
    const index = all.findIndex((s) => s.id === service.id);

    if (index >= 0) {
      all[index] = service;
    } else {
      all.push(service);
    }

    setStorageItem(STORAGE_KEYS.SERVICES, all);
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: index >= 0 ? "UPDATE_SERVICE" : "CREATE_SERVICE",
      entity_type: "Service",
      entity_id: service.slug,
      details: { title: service.title_en, isActive: service.is_active },
    });
    return true;
  },

  // 3. Settings & Opening Hours
  async getSettings(): Promise<ClinicSettings> {
    return getStorageItem<ClinicSettings>(STORAGE_KEYS.SETTINGS, defaultClinicSettings);
  },

  async updateSettings(settings: Partial<ClinicSettings>, adminEmail = "admin@sreesanjeevani.com"): Promise<ClinicSettings> {
    const current = await this.getSettings();
    const updated = { ...current, ...settings, updated_at: new Date().toISOString() };
    setStorageItem(STORAGE_KEYS.SETTINGS, updated);
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: "UPDATE_CLINIC_SETTINGS",
      entity_type: "ClinicSettings",
      entity_id: "clinic_profile",
      details: settings,
    });
    return updated;
  },

  async getOpeningHours(): Promise<ClinicOpeningHours[]> {
    return getStorageItem<ClinicOpeningHours[]>(STORAGE_KEYS.HOURS, defaultOpeningHours);
  },

  async updateOpeningHours(hours: ClinicOpeningHours[], adminEmail = "admin@sreesanjeevani.com"): Promise<boolean> {
    setStorageItem(STORAGE_KEYS.HOURS, hours);
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: "UPDATE_OPENING_HOURS",
      entity_type: "OpeningHours",
      details: { daysCount: hours.length },
    });
    return true;
  },

  // 4. Blog & Educational Content
  async getBlogPosts(): Promise<BlogPost[]> {
    return getStorageItem<BlogPost[]>(STORAGE_KEYS.BLOG, initialBlogPosts);
  },

  async saveBlogPost(post: BlogPost, adminEmail = "admin@sreesanjeevani.com"): Promise<boolean> {
    const all = await this.getBlogPosts();
    const index = all.findIndex((p) => p.id === post.id);
    if (index >= 0) {
      all[index] = post;
    } else {
      all.unshift(post);
    }
    setStorageItem(STORAGE_KEYS.BLOG, all);
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: index >= 0 ? "UPDATE_BLOG_POST" : "CREATE_BLOG_POST",
      entity_type: "BlogPost",
      entity_id: post.slug,
      details: { title: post.title },
    });
    return true;
  },

  // 5. Videos
  async getVideos(): Promise<VideoResource[]> {
    return getStorageItem<VideoResource[]>(STORAGE_KEYS.VIDEOS, initialVideoResources);
  },

  async saveVideo(video: VideoResource, adminEmail = "admin@sreesanjeevani.com"): Promise<boolean> {
    const all = await this.getVideos();
    const index = all.findIndex((v) => v.id === video.id);
    if (index >= 0) {
      all[index] = video;
    } else {
      all.push(video);
    }
    setStorageItem(STORAGE_KEYS.VIDEOS, all);
    await this.recordAuditEvent({
      admin_email: adminEmail,
      action: index >= 0 ? "UPDATE_VIDEO" : "ADD_VIDEO",
      entity_type: "VideoResource",
      entity_id: video.id,
      details: { title: video.title },
    });
    return true;
  },

  // 6. Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return getStorageItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
  },

  async toggleTestimonialStatus(id: string, isVerified: boolean, adminEmail = "admin@sreesanjeevani.com"): Promise<boolean> {
    const all = await this.getTestimonials();
    const index = all.findIndex((t) => t.id === id);
    if (index >= 0) {
      all[index].is_verified = isVerified;
      setStorageItem(STORAGE_KEYS.TESTIMONIALS, all);
      await this.recordAuditEvent({
        admin_email: adminEmail,
        action: isVerified ? "APPROVE_TESTIMONIAL" : "HIDE_TESTIMONIAL",
        entity_type: "Testimonial",
        entity_id: id,
        details: { isVerified },
      });
      return true;
    }
    return false;
  },

  // 7. Audit Log
  async getAuditEvents(): Promise<AuditEvent[]> {
    const defaultAudit: AuditEvent[] = [
      {
        id: "aud-1",
        admin_email: "admin@sreesanjeevani.com",
        action: "SYSTEM_INITIALIZED",
        entity_type: "System",
        details: { environment: "Production Ready", location: "Nellore, AP" },
        created_at: new Date(Date.now() - 604800000).toISOString(),
      },
    ];
    return getStorageItem<AuditEvent[]>(STORAGE_KEYS.AUDIT, defaultAudit);
  },

  async recordAuditEvent(event: {
    admin_email: string;
    action: string;
    entity_type: string;
    entity_id?: string;
    details: Record<string, any>;
  }): Promise<void> {
    const all = await this.getAuditEvents();
    const newEvent: AuditEvent = {
      id: "aud-" + Math.random().toString(36).substring(2, 9),
      admin_email: event.admin_email,
      action: event.action,
      entity_type: event.entity_type,
      entity_id: event.entity_id,
      details: event.details,
      created_at: new Date().toISOString(),
    };
    const updated = [newEvent, ...all.slice(0, 199)]; // Keep last 200 events
    setStorageItem(STORAGE_KEYS.AUDIT, updated);
  },
};
