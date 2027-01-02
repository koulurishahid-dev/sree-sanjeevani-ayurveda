import { z } from "zod";

// Phone number regex supporting 10 digit Indian mobile numbers (e.g. 9876543210, +91 9876543210, 09876543210)
const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;

export const appointmentBookingSchema = z.object({
  patient_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)")
    .max(100, "Name cannot exceed 100 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Please enter a valid name containing letters only"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long")
    .regex(phoneRegex, "Please enter a valid 10-digit Indian mobile number"),

  email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),

  service_id: z
    .string()
    .optional()
    .default("consultation"),

  service_name: z
    .string()
    .optional(),

  problem_chip: z
    .enum(["Back pain", "Knee pain", "Neck stiffness", "Stress/Sleep", "Other"])
    .optional(),

  source: z
    .enum(["online", "walk_in", "phone"])
    .optional()
    .default("online"),

  honeypot: z
    .string()
    .max(0, "Spam detected")
    .optional()
    .or(z.literal("")),

  requested_date: z
    .string()
    .min(1, "Please select an appointment date")
    .refine((dateStr) => {
      const [y, m, d] = dateStr.split("-").map(Number);
      if (!y || !m || !d) return false;
      const selected = new Date(y, m - 1, d);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, {
      message: "Appointment date cannot be in the past",
    }),

  requested_time_slot: z
    .string()
    .min(1, "Please choose a time slot"),

  consultation_mode: z
    .enum(["in_clinic", "online_video"])
    .default("in_clinic"),

  appointment_kind: z
    .enum(["doctor_op", "treatment", "video_call"])
    .optional()
    .default("doctor_op"),

  online_platform: z
    .enum(["Google Meet", "Zoom"])
    .optional(),

  non_sensitive_message: z
    .string()
    .max(500, "Message cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),

  consent_obtained: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must provide consent to submit an appointment request",
    }),
});

export type AppointmentBookingInput = z.infer<typeof appointmentBookingSchema>;

export const adminLoginSchema = z.object({
  email: z.string().email("Please enter a valid administrator email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "rescheduled", "cancelled"]),
  admin_notes: z.string().max(1000).optional(),
  rescheduled_date: z.string().optional(),
  rescheduled_slot: z.string().optional(),
});
