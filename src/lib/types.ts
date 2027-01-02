export type AppointmentStatus =
  | 'booked'
  | 'pending'
  | 'confirmed'
  | 'arrived'
  | 'completed'
  | 'no_show'
  | 'rescheduled'
  | 'cancelled';
export type ConsultationMode = 'in_clinic' | 'online_video';
export type AppointmentKind = 'doctor_op' | 'treatment' | 'video_call';
export type OnlinePlatform = 'Google Meet' | 'Zoom';
export type BookingSource = 'online' | 'walk_in' | 'phone';
export type ProblemChip = 'Back pain' | 'Knee pain' | 'Neck stiffness' | 'Stress/Sleep' | 'Other';

export interface ClinicHoliday {
  id: string;
  holiday_date: string; // YYYY-MM-DD
  title: string;
  created_at: string;
}

export interface Service {
  id: string;
  slug: string;
  title_en: string;
  title_te: string;
  summary_en: string;
  summary_te: string;
  description_en: string;
  description_te?: string;
  indications: string[];
  category: 'Panchakarma' | 'Rejuvenation' | 'Body Therapy' | 'Pain Management' | 'Spine Care' | 'Clinical Consultation';
  duration_mins: number;
  price_starting: number;
  is_active: boolean;
  display_order: number;
  image_url?: string;
}

export interface AppointmentRequest {
  id: string;
  reference_no: string;
  patient_name: string;
  phone: string;
  email?: string;
  service_id: string;
  service_name?: string;
  requested_date: string; // YYYY-MM-DD
  requested_time_slot: string; // e.g. "09:30 AM - 10:00 AM"
  consultation_mode?: ConsultationMode;
  appointment_kind?: AppointmentKind;
  online_platform?: OnlinePlatform;
  problem_chip?: ProblemChip;
  source?: BookingSource;
  manage_token?: string;
  non_sensitive_message?: string;
  status: AppointmentStatus;
  admin_notes?: string;
  consent_obtained: boolean;
  created_at: string;
  updated_at: string;
}

export interface ClinicOpeningHours {
  id: string;
  day_of_week: number; // 0=Sunday, 1=Monday...
  day_name: string;
  is_closed: boolean;
  morning_open: string;
  morning_close: string;
  evening_open: string | null;
  evening_close: string | null;
  slot_interval_minutes: number;
  max_concurrent_patients: number;
}

export interface ClinicSettings {
  clinic_name: string;
  doctor_name: string;
  doctor_qualifications: string;
  doctor_registration: string;
  phone: string;
  whatsapp_number: string;
  email: string;
  address_line: string;
  google_maps_url: string;
  consultation_fee_note: string;
  notice_banner: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  title_te?: string;
  excerpt: string;
  excerpt_te?: string;
  content: string;
  category: string;
  author_name: string;
  author_title: string;
  read_time: string;
  tags: string[];
  is_published: boolean;
  published_at: string;
}

export interface VideoResource {
  id: string;
  title: string;
  title_te?: string;
  youtube_id: string;
  description: string;
  category: string;
  is_featured: boolean;
  display_order: number;
}

export interface Testimonial {
  id: string;
  patient_initials: string;
  location: string;
  feedback_text: string;
  treatment_received: string;
  rating: number;
  is_verified: boolean;
  created_at: string;
}

export interface AuditEvent {
  id: string;
  admin_email: string;
  action: string;
  entity_type: string;
  entity_id?: string;
  details: Record<string, any>;
  ip_address?: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'clinic_manager' | 'receptionist';
  is_active: boolean;
  last_login?: string;
}

export type Language = 'en' | 'te';
