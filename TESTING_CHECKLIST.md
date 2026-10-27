# Quality Assurance & Testing Checklist
**Project:** Sree Sanjeevani Ayurvedha Vaidyalayam Website & Management Platform  
**Target Region:** Nellore, Andhra Pradesh, India  
**Chief Physician:** Dr. Jamal Khan, B.A.M.S. (Specialist in Kerala Panchakarma Chikitsa)

---

## 1. Design & Branding Verification
- [x] **Colour Palette Compliance:**
  - Primary: Forest green (`#173D30`) applied to main headers, badges, buttons, and footers.
  - Secondary: Sage green (`#91A98B`) used for subtle borders, backgrounds, and badges.
  - Background: Warm ivory (`#F8F5EC`) for comforting, natural Ayurvedic tone.
  - Accent: Muted gold (`#D9B976`) for primary CTAs, highlight badges, and focus borders.
- [x] **Typography & Hierarchy:**
  - Headings: Poppins font family.
  - Body: Inter font family.
- [x] **Mobile-First Layout:** Tested across smartphone, tablet, and desktop viewports.
- [x] **Sticky Contact Bar:** Sticky Call Now and WhatsApp buttons visible on mobile screens.

---

## 2. Page Coverage Checklist (All 12 Pages Built)
- [x] **Page 1: Home (`/`)**:
  - Hero with clinic highlights, headline, appointment CTA, WhatsApp shortcut.
  - Doctor profile section with Dr. Jamal Khan's credentials.
  - Treatments overview with active cards.
  - 3-stage Kerala Panchakarma explanation.
  - Educational articles preview and embedded YouTube video guides.
  - Verified patient feedback section with clinical modesty notes.
  - Interactive operating hours with live "Open Now / Closed" indicator.
  - FAQ accordion with English and Telugu answers.
- [x] **Page 2: About the Clinic (`/about`)**:
  - Classical heritage, hygiene standards, GMP pharmacopeia, and clinical safety.
- [x] **Page 3: Doctor Profile (`/doctor`)**:
  - Dr. Jamal Khan's B.A.M.S. degree, AP Board registration notice, pulse exam method.
- [x] **Page 4: Treatments & Services (`/services`)**:
  - Filter by category, real-time keyword search, durations and starting fees.
- [x] **Page 5: Treatment Details (`/services/[slug]`)**:
  - Detailed procedure breakdown, Purvakarma, Pradhanakarma, Paschatkarma, indications, and booking button.
- [x] **Page 6: Health Education Blog (`/blog` and `/blog/[slug]`)**:
  - Classical Ayurvedic articles (Panchakarma, Dinacharya, Spine & Joint Care, Gut Agni).
  - Estimated read times, tags, and clear medical educational disclaimers.
- [x] **Page 7: Videos & Health Tips (`/videos`)**:
  - Responsive embedded video guides with categories and YouTube player controls.
- [x] **Page 8: Book an Appointment (`/book`)**:
  - Interactive form with real-time Zod validation, date/slot selection, and receipt slip.
- [x] **Page 9: Contact and Location (`/contact`)**:
  - Complete Nellore address (Trunk Road, Opp. Children's Park), phone, WhatsApp, Google Maps link, and emergency hospital disclaimer.
- [x] **Page 10: Privacy Policy (`/privacy-policy`)**:
  - In compliance with Indian Digital Personal Data Protection Act (DPDP Act 2023).
  - Explicit statement that sensitive medical files are NOT collected online.
- [x] **Page 11: Terms and Conditions (`/terms`)**:
  - Non-guarantee of cure, appointment policies, emergency limitation, and Nellore jurisdiction.
- [x] **Page 12: Admin Login & Dashboard (`/admin/login`, `/admin`)**:
  - Secure authentication with Supabase / demo fallback.
  - Metrics overview, appointments manager, services manager, articles CMS, testimonials, hours configuration, and audit logs.

---

## 3. Appointment Workflow & Security Testing
- [x] **Duplicate Booking Prevention:** System blocks requests with identical phone numbers on the same date and time slot.
- [x] **Double-Booking Limit:** Restricts each 30-minute window to a maximum of 2 patients to ensure adequate pulse examination time.
- [x] **Past Date Restriction:** Disallows picking dates earlier than today's date.
- [x] **Validation Rules:**
  - Full Name: At least 2 characters, alphabetic.
  - Phone: Valid 10-digit Indian mobile number format.
  - Consent Checkbox: Mandatory before submission.
- [x] **Confirmation Receipt:**
  - Automatically generates standard reference: `SSAV-YYYYMMDD-XXXX`.
  - One-click "Confirm via WhatsApp" with pre-filled message.
  - "Print / Save Booking Slip" with dedicated print stylesheets.

---

## 4. Administrative Controls & Audit Logging
- [x] **Authentication:** Protected admin layout redirecting unauthenticated visitors to `/admin/login`.
- [x] **Status Transitions:** Admin can Confirm, Reschedule (new date/slot), or Cancel requests.
- [x] **Admin Notes:** Internal notes field for patient prep instructions.
- [x] **Audit Trail:** Every status change, service edit, and hours adjustment is permanently recorded with timestamps in the administrative audit log.

---

## 5. SEO & Accessibility Checklist
- [x] Semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- [x] Validated JSON-LD `MedicalClinic` structured data embedded in root layout.
- [x] Dynamic `sitemap.xml` listing static pages and all dynamic treatment and blog URLs.
- [x] Configured `robots.txt` disallowing `/admin/` and `/api/` from web crawlers.
- [x] Bilingual toggle support: English and Telugu (తెలుగు) options.
