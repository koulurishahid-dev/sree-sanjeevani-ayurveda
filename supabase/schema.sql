-- ============================================================================
-- Sree Sanjeevani Ayurvedha Vaidyalayam - Production Database Schema
-- Location: Nellore, Andhra Pradesh, India
-- Specialization: Classical Ayurveda & Kerala Panchakarma Chikitsa
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Services & Treatments Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(120) UNIQUE NOT NULL,
    title_en VARCHAR(200) NOT NULL,
    title_te VARCHAR(200),
    summary_en TEXT NOT NULL,
    summary_te TEXT,
    description_en TEXT NOT NULL,
    description_te TEXT,
    indications TEXT[] DEFAULT '{}',
    category VARCHAR(80) NOT NULL DEFAULT 'Panchakarma',
    duration_mins INT DEFAULT 60,
    price_starting INT DEFAULT 500,
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for services
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active);

-- 2. Clinic Opening Hours Table
CREATE TABLE IF NOT EXISTS clinic_opening_hours (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Sunday, 1=Monday...
    day_name VARCHAR(20) NOT NULL,
    is_closed BOOLEAN DEFAULT FALSE,
    morning_open TIME DEFAULT '09:00:00',
    morning_close TIME DEFAULT '13:00:00',
    evening_open TIME DEFAULT '17:00:00',
    evening_close TIME DEFAULT '20:30:00',
    slot_interval_minutes INT DEFAULT 30,
    max_concurrent_patients INT DEFAULT 2,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Clinic Holidays Table
CREATE TABLE IF NOT EXISTS clinic_holidays (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    holiday_date DATE NOT NULL UNIQUE,
    title VARCHAR(150) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Appointment Requests Table
CREATE TYPE appointment_status AS ENUM ('booked', 'pending', 'confirmed', 'arrived', 'completed', 'no_show', 'rescheduled', 'cancelled');

CREATE TABLE IF NOT EXISTS appointment_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reference_no VARCHAR(30) UNIQUE NOT NULL,
    manage_token VARCHAR(64) UNIQUE,
    patient_name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    service_id UUID REFERENCES services(id) ON DELETE SET NULL,
    service_name VARCHAR(200),
    problem_chip VARCHAR(40),
    source VARCHAR(20) DEFAULT 'online',
    requested_date DATE NOT NULL,
    requested_time_slot VARCHAR(50) NOT NULL,
    consultation_mode VARCHAR(20) DEFAULT 'in_clinic',
    online_platform VARCHAR(30),
    non_sensitive_message TEXT,
    status appointment_status DEFAULT 'booked',
    admin_notes TEXT,
    consent_obtained BOOLEAN NOT NULL DEFAULT TRUE,
    patient_ip_hash VARCHAR(64),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prevent double-booking on the same date + slot; cancelled slots reopen automatically
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_active_slot
  ON appointment_requests (requested_date, requested_time_slot)
  WHERE status <> 'cancelled';

-- Indexes for appointment queries
CREATE INDEX IF NOT EXISTS idx_appointments_ref ON appointment_requests(reference_no);
CREATE INDEX IF NOT EXISTS idx_appointments_phone ON appointment_requests(phone);
CREATE INDEX IF NOT EXISTS idx_appointments_date_slot ON appointment_requests(requested_date, requested_time_slot);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointment_requests(status);

-- 5. Admin Users and Roles Table
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_user_id UUID UNIQUE, -- References auth.users(id) in Supabase
    email VARCHAR(200) UNIQUE NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(50) DEFAULT 'clinic_manager' CHECK (role IN ('super_admin', 'clinic_manager', 'receptionist')),
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Health Education Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(150) UNIQUE NOT NULL,
    title VARCHAR(250) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'Ayurvedic Lifestyle',
    author_name VARCHAR(100) DEFAULT 'Dr. Jamal Khan',
    author_title VARCHAR(100) DEFAULT 'Chief Ayurvedic Physician & Panchakarma Specialist',
    read_time VARCHAR(20) DEFAULT '5 min read',
    tags TEXT[] DEFAULT '{}',
    is_published BOOLEAN DEFAULT TRUE,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blog_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_published ON blog_posts(is_published);

-- 7. Video Resources
CREATE TABLE IF NOT EXISTS video_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(250) NOT NULL,
    youtube_id VARCHAR(50) NOT NULL,
    description TEXT,
    category VARCHAR(100) DEFAULT 'Ayurvedic Guidance',
    is_featured BOOLEAN DEFAULT FALSE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Approved Patient Testimonials (Strictly verified feedback only)
CREATE TABLE IF NOT EXISTS approved_testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_initials VARCHAR(100) NOT NULL,
    location VARCHAR(100) DEFAULT 'Nellore, AP',
    feedback_text TEXT NOT NULL,
    treatment_received VARCHAR(150),
    rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
    is_verified BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Administrative Audit Log
CREATE TABLE IF NOT EXISTS administrative_audit_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_email VARCHAR(200) NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100),
    details JSONB DEFAULT '{}'::jsonb,
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_time ON administrative_audit_events(created_at DESC);

-- 10. Clinic Settings (Single row key-value / record)
CREATE TABLE IF NOT EXISTS clinic_settings (
    id INT PRIMARY KEY DEFAULT 1,
    clinic_name VARCHAR(200) NOT NULL DEFAULT 'Sree Sanjeevani Ayurvedha Vaidyalayam',
    doctor_name VARCHAR(150) NOT NULL DEFAULT 'Dr. Jamal Khan',
    doctor_qualifications VARCHAR(250) NOT NULL DEFAULT 'B.A.M.S. (Bachelor of Ayurvedic Medicine & Surgery), Specialist in Kerala Panchakarma Chikitsa',
    doctor_registration VARCHAR(150) NOT NULL DEFAULT 'APMC / State Board of Ayurvedic & Homoeopathic Systems of Medicine (Verified)',
    phone VARCHAR(50) NOT NULL DEFAULT '+91 94402 85678',
    whatsapp_number VARCHAR(50) NOT NULL DEFAULT '919440285678',
    email VARCHAR(150) NOT NULL DEFAULT 'care@sreesanjeevani.in',
    address_line VARCHAR(300) NOT NULL DEFAULT 'Trunk Road, Opposite Children''s Park, Nellore, Andhra Pradesh 524001',
    google_maps_url TEXT NOT NULL DEFAULT 'https://maps.google.com/?q=Nellore+Andhra+Pradesh',
    consultation_fee_note VARCHAR(200) DEFAULT 'Standard consultation fee applicable. Prior appointment recommended.',
    notice_banner TEXT DEFAULT 'Authentic Kerala Panchakarma therapies conducted under classical Ayurvedic principles.',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure only one row in clinic_settings
INSERT INTO clinic_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_opening_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_holidays ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE approved_testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE administrative_audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_settings ENABLE ROW LEVEL SECURITY;

-- 1. Public Read Policies (for active / published records)
CREATE POLICY "Public can view active services" ON services
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public can view opening hours" ON clinic_opening_hours
    FOR SELECT USING (TRUE);

CREATE POLICY "Public can view holidays" ON clinic_holidays
    FOR SELECT USING (TRUE);

CREATE POLICY "Public can view published blog posts" ON blog_posts
    FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view video resources" ON video_resources
    FOR SELECT USING (TRUE);

CREATE POLICY "Public can view verified testimonials" ON approved_testimonials
    FOR SELECT USING (is_verified = TRUE);

CREATE POLICY "Public can view clinic settings" ON clinic_settings
    FOR SELECT USING (TRUE);

-- 2. Public Appointment Creation
CREATE POLICY "Public can submit appointment request" ON appointment_requests
    FOR INSERT WITH CHECK (consent_obtained = TRUE);

-- 3. Administrator Policies (Requires authenticated Supabase user)
CREATE POLICY "Admins full access to appointments" ON appointment_requests
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to services" ON services
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to opening hours" ON clinic_opening_hours
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to holidays" ON clinic_holidays
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to blog" ON blog_posts
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to videos" ON video_resources
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to testimonials" ON approved_testimonials
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to clinic settings" ON clinic_settings
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

CREATE POLICY "Admins full access to audit log" ON administrative_audit_events
    FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Opening Hours (Mon-Sat: 09:00 - 13:00, 17:00 - 20:30; Sun: Morning only)
INSERT INTO clinic_opening_hours (day_of_week, day_name, is_closed, morning_open, morning_close, evening_open, evening_close)
VALUES
(1, 'Monday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(2, 'Tuesday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(3, 'Wednesday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(4, 'Thursday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(5, 'Friday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(6, 'Saturday', FALSE, '09:00:00', '13:00:00', '17:00:00', '20:30:00'),
(0, 'Sunday', FALSE, '09:30:00', '13:00:00', NULL, NULL)
ON CONFLICT DO NOTHING;

-- Initial Authentic Ayurvedic Services
INSERT INTO services (slug, title_en, title_te, summary_en, summary_te, description_en, indications, category, duration_mins, price_starting, display_order)
VALUES
(
    'kerala-panchakarma-chikitsa',
    'Kerala Panchakarma Chikitsa',
    'కేరళ పంచకర్మ చికిత్స',
    'Authentic five-fold Ayurvedic bio-cleansing protocol tailored to individual prakriti (constitution) and doshic imbalances.',
    'శరీర విష పదార్థాలను శుద్ధి చేసి సహజ ఆరోగ్యాన్ని పునరుద్ధరించే ప్రామాణిక కేరళ పంచకర్మ విధానం.',
    'Panchakarma is the cornerstone of classical Ayurvedic healing. At Sree Sanjeevani Ayurvedha Vaidyalayam, Dr. Jamal Khan administers authentic Kerala traditions including Purvakarma (Snehana & Swedana), Pradhanakarma (Vamana, Virechana, Vasti, Nasya, Raktamokshana as clinically indicated), and Paschatkarma (dietary and lifestyle regimen). Every step is conducted under strict medical supervision using traditionally prepared herbal oils.',
    ARRAY['Chronic joint stiffness', 'Metabolic imbalance', 'Digestive weakness', 'Seasonal detoxification', 'Stress and fatigue'],
    'Panchakarma',
    90,
    1500,
    1
),
(
    'shirodhara-therapy',
    'Shirodhara (Stress & Sleep Therapy)',
    'శిరోధార చికిత్స (ఒత్తిడి & నిద్రలేమి నివారణ)',
    'A continuous rhythmic stream of lukewarm medicated herbal oil gently poured over the forehead (ajna chakra).',
    'గోరువెచ్చని ఔషధ తైలంతో నుదిటిపై ధారగా పోసే ప్రశాంతమైన చికిత్స.',
    'Shirodhara is a reverent Ayurvedic relaxation procedure that soothes the hypothalamus, balances Vata and Pitta doshas, and supports deep neurological rest. Ideal for mental fatigue, sleep disturbances, hypertension management support, and migraine tension.',
    ARRAY['Insomnia & disturbed sleep', 'Chronic stress and anxiety', 'Tension headaches and migraines', 'Mental fatigue', 'Hair & scalp health'],
    'Rejuvenation',
    60,
    1200,
    2
),
(
    'abhyanga-swedana',
    'Abhyanga & Herb-Infused Swedana',
    'అభ్యంగనం & మూలికా స్వేదనం',
    'Full body therapeutic synchronized warm oil massage followed by steam detoxification with medicinal herbs.',
    'ఔషధ తైల మర్దన మరియు మూలికా ఆవిరి స్నానంతో కూడిన నొప్పుల నివారణ చికిత్స.',
    'Traditional rhythmic massage using warm medicated oils that nourish bodily tissues (dhatus), lubricate the joints, stimulate lymphatic drainage, and relieve muscular stiffness, followed by gentle herbal steam chamber therapy.',
    ARRAY['General body aches', 'Poor circulation', 'Dry skin conditions', 'Neuromuscular fatigue', 'Vata disorders'],
    'Body Therapy',
    60,
    1000,
    3
),
(
    'kizhi-potli-massage',
    'Elakizhi & Podikizhi (Herbal Bolus Therapy)',
    'కిళి చికిత్స (మూలికా పొట్లాల కాపడం)',
    'Application of warm poultices packed with medicinal leaves and therapeutic powders fried in herbal oils.',
    'వేడి మూలికా పొట్లాలతో కీళ్ల నొప్పులు మరియు వెన్నునొప్పి నివారణ చికిత్స.',
    'Kizhi involves gentle rhythmic pounding with heated medicinal herb boluses. It provides rapid relief for acute and chronic muscular inflammation, disc disorders, sciatica, and osteoarthritis stiffness.',
    ARRAY['Back pain & sciatica', 'Cervical & lumbar spondylosis', 'Knee osteoarthritis', 'Frozen shoulder', 'Post-injury stiffness'],
    'Pain Management',
    60,
    1200,
    4
),
(
    'kati-vasti-spine-care',
    'Kati Vasti & Greeva Vasti (Spine Care)',
    'కటి వస్తి & గ్రీవ వస్తి (వెన్ను సంరక్షణ)',
    'Retaining warm medicated herbal oil over the lumbar or cervical spine using a dough reservoir ring.',
    'వెన్నుపూస మరియు మెడ నొప్పులకు సాంప్రదాయ తైల ధారణ ప్రక్రియ.',
    'A specialized localized Ayurvedic therapy where warm herbal oils are held in place over the affected vertebral region for a specific duration, penetrating deep into spinal tissues to relieve nerve compression and strengthen spinal muscles.',
    ARRAY['Lower backache (lumbago)', 'Slip disc / disc prolapse support', 'Neck stiffness', 'Sciatic nerve discomfort'],
    'Spine Care',
    45,
    900,
    5
),
(
    'skin-and-lifestyle-consultation',
    'Skin Care & Lifestyle Disorder Care',
    'చర్మ సంరక్షణ & జీవనశైలి వ్యాధుల సంప్రదింపులు',
    'Individualized classical Ayurvedic protocols for chronic skin conditions, digestive complaints, and metabolic wellness.',
    'దీర్ఘకాలిక చర్మ సమస్యలు మరియు జీర్ణక్రియ సంబంధిత సమస్యలకు సమగ్ర ఆయుర్వేద సంప్రదింపు.',
    'Holistic evaluation identifying the root cause (nidana) of disorders such as psoriasis, eczema, acne, allergic dermatitis, acidity, IBS, and lifestyle metabolic conditions. Emphasizes dosha-balancing diet, gut correction, and internal herbal formulations.',
    ARRAY['Psoriasis and eczema support', 'Acne vulgaris', 'Hyperacidity & indigestion', 'Metabolic sluggishness'],
    'Clinical Consultation',
    40,
    500,
    6
)
ON CONFLICT (slug) DO NOTHING;
