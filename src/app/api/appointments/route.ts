import { NextRequest, NextResponse } from "next/server";
import { appointmentBookingSchema } from "@/lib/validation";
import { clinicStore } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Server-side Zod validation
    const validationResult = appointmentBookingSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: validationResult.error.flatten().fieldErrors,
          message: "Please correct the errors in the form.",
        },
        { status: 400 }
      );
    }

    const {
      patient_name,
      phone,
      email,
      service_id,
      service_name,
      requested_date,
      requested_time_slot,
      consultation_mode,
      online_platform,
      non_sensitive_message,
      consent_obtained,
    } = validationResult.data;

    // Check duplicate and capacity via store
    const result = await clinicStore.createAppointment({
      patient_name,
      phone,
      email,
      service_id,
      service_name,
      requested_date,
      requested_time_slot,
      consultation_mode,
      online_platform,
      non_sensitive_message,
      consent_obtained,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.error || "Unable to reserve this appointment slot.",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Appointment request registered successfully.",
        appointment: result.appointment,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API error creating appointment:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error occurred while processing appointment.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const appointments = await clinicStore.getAppointments();
    return NextResponse.json({ success: true, appointments });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}
