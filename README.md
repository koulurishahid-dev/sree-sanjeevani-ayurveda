# Sree Sanjeevani Ayurvedha Vaidyalayam Website & Clinic Management System

A modern, responsive, high-performance website and appointment management platform built for **Sree Sanjeevani Ayurvedha Vaidyalayam**, an authentic Ayurvedic clinic specializing in **Classical Kerala Panchakarma Chikitsa**, located in **Nellore, Andhra Pradesh, India**, under the medical leadership of **Dr. Jamal Khan, B.A.M.S.**

---

## 🌿 1. Brand Identity & Design System

The visual design delivers a soothing, natural Ayurvedic aesthetic:
- **Primary Color:** Forest Green (`#173D30`) — represents natural herbal vitality, trust, and clinical depth.
- **Secondary Color:** Sage Green (`#91A98B`) — represents gentle rejuvenation and botanical balance.
- **Background Color:** Warm Ivory (`#F8F5EC`) — soft, calming, parchment-like readability.
- **Accent Color:** Muted Gold (`#D9B976`) — represents classical Ayurvedic heritage (*Suvarna*).
- **Typography:** **Poppins** for headings and **Inter** for crisp, accessible body text.
- **Bilingual Interface:** Instant language toggle between **English** and **Telugu (తెలుగు)** for local community accessibility in Nellore.

---

## 📄 2. Complete Pages Built (12 Core Pages)

1. **Home (`/`)**:
   - Header with clinic logo, navigation, bilingual switch, and appointment CTA.
   - Hero section with clinical imagery, key pillars, and instant Call / WhatsApp buttons.
   - Doctor profile with Dr. Jamal Khan's qualifications and AP Medical Board registration.
   - Treatment cards for confirmed therapies (Panchakarma, Shirodhara, Kizhi, Kati Vasti, etc.).
   - Panchakarma deep-dive section (Purvakarma, Pradhanakarma, Paschatkarma).
   - Health education blog preview and embedded YouTube video guides.
   - Verified patient feedback and experiences.
   - Interactive opening hours table with real-time "Open Now / Closed" indicator.
   - Frequently Asked Questions (FAQ) accordion.
   - Comprehensive footer with legal information and ethical disclaimers.
   - Sticky mobile bottom bar for one-tap calling and WhatsApp enquiry.

2. **About the Clinic (`/about`)**:
   - Foundational ethos of classical Ayurveda, hygiene protocols, and GMP-certified pharmacopeia.

3. **Doctor Profile (`/doctor`)**:
   - Detailed professional biography of Dr. Jamal Khan, B.A.M.S.
   - Diagnostic approach: *Ashtavidha Pariksha* and *Nadi Pariksha* (Pulse Examination).
   - Clinical ethics statement: Zero false cure claims or unsubstantiated guarantees.

4. **Treatments and Services (`/services`)**:
   - Filter by category (Panchakarma, Rejuvenation, Body Therapy, Pain Management, Spine Care, Clinical Consultation).
   - Real-time search across therapies and clinical indications.

5. **Individual Treatment Details (`/services/[slug]`)**:
   - Full procedure breakdown, classical indications, duration, and starting price.
   - Direct booking button with service pre-selected.

6. **Health Education Blog (`/blog` and `/blog/[slug]`)**:
   - Educational articles on Panchakarma science, Dinacharya morning rituals, Joint care, and Gut Agni.
   - Estimated read times, tags, and healthcare disclaimers.

7. **Videos and Health Tips (`/videos`)**:
   - Responsive embedded YouTube guides on pulse examination, Shirodhara, and joint ergonomics.

8. **Book an Appointment (`/book`)**:
   - Multi-step validation preventing double-booking and duplicate requests.
   - Non-sensitive notes with privacy warnings.
   - Instant booking confirmation slip with reference number (`SSAV-YYYYMMDD-XXXX`), WhatsApp button, and print styling.

9. **Contact and Location (`/contact`)**:
   - Physical address on Trunk Road, Opp. Children's Park, Nellore, AP.
   - Interactive schedule, phone call link, WhatsApp link, and Google Maps directions.
   - Emergency hospital advisory notice.

10. **Privacy Policy (`/privacy-policy`)**:
    - Formulated in compliance with India's **Digital Personal Data Protection Act (DPDP Act), 2023**.
    - Explicit statement that confidential medical records are never accepted online.

11. **Terms and Conditions (`/terms`)**:
    - Classical Ayurvedic therapeutic terms, non-guarantee of cure, and Nellore jurisdiction.

12. **Admin Portal (`/admin/login`, `/admin`)**:
    - Secure administrator authentication.
    - Live metrics overview (Total, Pending, Confirmed, Cancelled).
    - Appointment manager (Confirm, Reschedule, Cancel, WhatsApp patient link, add notes).
    - Service catalog manager (Add, Edit, Activate/Deactivate therapies).
    - CMS manager for Blog articles and YouTube video resources.
    - Testimonial approval workflow.
    - Clinic timings and contact information settings.
    - Immutable administrative audit log.

---

## 🛠️ 3. Technical Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Typography plugin
- **Icons:** Lucide React
- **Validation:** Zod Schema Validation
- **Database & Authentication:** Supabase PostgreSQL & Supabase Auth
- **Resilience Layer:** Works out of the box with persistent local storage when Supabase environment variables are in setup mode, and connects to Supabase PostgreSQL when credentials are provided.
- **SEO & Compliance:** LocalBusiness JSON-LD Schema, dynamic `sitemap.xml`, and `robots.txt`.

---

## 🚀 4. Getting Started & Local Development

### 1. Prerequisites
- Node.js 18.17+ or 20+
- npm or yarn

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Default demo administrator credentials for immediate access:
- **Email:** `admin@sreesanjeevani.com`
- **Password:** `Ayurveda@Nellore2026`

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ 5. Database Schema & Supabase Setup

The complete production database schema is provided in `supabase/schema.sql`.

To deploy to Supabase:
1. Log in to [Supabase](https://supabase.com) and create a new project.
2. Navigate to **SQL Editor** in the left menu.
3. Paste the contents of `supabase/schema.sql` and click **Run**.
4. Retrieve your **Project URL** and **Anon Key** from `Project Settings -> API`.
5. Add them to your `.env.local` or Vercel Environment Variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

---

## 👨‍⚕️ 6. Clinic Administrator Management Guide

### 1. Accessing the Admin Portal
Visit `/admin/login` and sign in with your administrator email and password.

### 2. Managing Appointment Requests
- Navigate to **Appointments**.
- Filter by status (**Pending**, **Confirmed**, **Rescheduled**, or **Cancelled**) or search by patient name/phone.
- Click **Confirm** to lock in the patient's slot.
- Click **Reschedule** to select a new appointment date and time window.
- Click the **WhatsApp icon** next to any appointment to open a direct chat with the patient with pre-filled details.
- Add administrative preparation notes (e.g. &ldquo;Advised patient to bring previous X-Ray reports&rdquo;).

### 3. Managing Services & Therapies
- Navigate to **Treatments & Services**.
- Click **Add New Service** to create a new therapy, or click **Edit** on existing services.
- You can adjust duration, starting consultation fees, and toggle active/inactive status.

### 4. Updating Clinic Hours & Contact Info
- Navigate to **Hours & Clinic Info**.
- Update daily morning and evening opening and closing hours.
- Mark specific days as closed or on holiday.
- Update clinic telephone numbers or address. All changes immediately reflect on the public website.

### 5. Reviewing the Audit Trail
- Navigate to **Audit Log** to inspect all administrative actions with exact timestamps and admin user emails.

---

## ⚖️ 7. Healthcare Safety & Legal Compliance

In compliance with Indian healthcare advertising regulations, the Medical Council guidelines, and the AYUSH Ministry:
- **No Guaranteed Cures:** No claims of instantaneous or guaranteed healing are made.
- **Educational Distinction:** Educational articles and videos are clearly marked as general wellness guidance and never as clinical prescriptions.
- **Patient Privacy:** Patients are never asked to transmit sensitive diagnostic scans or private medical histories through web forms.
- **Emergency Clarification:** Clear emergency hospital guidance is displayed on contact pages and footers.
