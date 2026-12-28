import { ClinicOpeningHours, ClinicSettings } from "@/lib/types";

export const defaultClinicSettings: ClinicSettings = {
  clinic_name: "Sree Sanjeevani Ayurveda Vaidyasala",
  doctor_name: "Dr. K. Khaja Mastan",
  doctor_qualifications: "B.A.M.S. · 3rd Generation Herbal Practitioner (Special Care: Infertility)",
  doctor_registration: "Reg. No. [AP-AYU-XXXX] | Board of Indian Medicine, Andhra Pradesh",
  phone: "+91 70756 49399",
  whatsapp_number: "917075649399",
  email: "care@sreesanjeevani.in",
  address_line: "Door No. 15/02/12, Beside Navata Transport, Opposite Ward Sachivalayam, Near Atmakur Bus Stand, James Garden, Ramamurthy Nagar, Nellore, Andhra Pradesh 524001",
  google_maps_url: "https://www.google.com/maps/search/?api=1&query=Sree+Sanjeevani+Ayurveda+Vaidyalayam+Beside+Navata+Transport+James+Garden+Nellore",
  consultation_fee_note: "Listed as Open 24 Hours on Google Maps. OPD Hours: Mon–Sat 9:00 AM–10:00 PM, Sun 9:00 AM–10:30 PM. Patients are advised to call ahead to confirm doctor availability. On-site parking available; cash payments accepted.",
  notice_banner: "Ayurvedic Hospital & Keraliya Panchakarma Center in Nellore (Est. 2008) · 4.9★ on Google & Justdial. Jamal Khan's treatments are also available in this hospital.",
  updated_at: new Date().toISOString(),
};

export const defaultOpeningHours: ClinicOpeningHours[] = [
  {
    id: "1",
    day_of_week: 1,
    day_name: "Monday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "2",
    day_of_week: 2,
    day_name: "Tuesday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "3",
    day_of_week: 3,
    day_name: "Wednesday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "4",
    day_of_week: 4,
    day_name: "Thursday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "5",
    day_of_week: 5,
    day_name: "Friday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "6",
    day_of_week: 6,
    day_name: "Saturday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:00",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
  {
    id: "0",
    day_of_week: 0,
    day_name: "Sunday",
    is_closed: false,
    morning_open: "09:00",
    morning_close: "22:30",
    evening_open: null,
    evening_close: null,
    slot_interval_minutes: 30,
    max_concurrent_patients: 2,
  },
];

export interface FAQItem {
  id: string;
  question_en: string;
  question_te: string;
  answer_en: string;
  answer_te: string;
}

export const clinicFAQs: FAQItem[] = [
  {
    id: "faq-1",
    question_en: "What is Keraliya Panchakarma and who can undergo it?",
    question_te: "కేరళ పంచకర్మ అంటే ఏమిటి? ఎవరికి ఇది అవసరం?",
    answer_en: "Panchakarma is the traditional five-fold bio-purification therapy of Ayurveda. It aims to eliminate deep-seated metabolic toxins (Ama) and restore balance among the Tridoshas (Vata, Pitta, and Kapha). It is prescribed following a clinical assessment for chronic spine/joint conditions, metabolic stress, and seasonal rejuvenation under Dr. Khaja Mastan's direct supervision.",
    answer_te: "పంచకర్మ అనేది ఆయుర్వేదంలో శరీర విషాలను తొలగించి, వాత, పిత్త, కఫ దోషాలను సమతుల్యం చేసే ప్రాచీన పవిత్ర చికిత్స. కీళ్ల నొప్పులు, జీర్ణ సమస్యలు, చర్మ వ్యాధులు మరియు ఒత్తిడికి డాక్టర్ ఖాజా మస్తాన్ గారి పర్యవేక్షణలో అనుకూలంగా నిర్వహించబడుతుంది.",
  },
  {
    id: "faq-2",
    question_en: "Is prior booking mandatory before visiting the clinic?",
    question_te: "క్లినిక్ సందర్శించడానికి ముందస్తు బుకింగ్ తప్పనిసరిగా చేయాలా?",
    answer_en: "Yes, we strongly recommend reserving your appointment in advance. Classical Ayurvedic consultations include thorough pulse assessment (Nadi Pariksha) and individualized health evaluation, which require dedicated time. Booking ahead prevents waiting and guarantees slot availability.",
    answer_te: "అవును, ముందస్తుగా సమయం బుక్ చేసుకోవడం చాలా మంచిది. నాడీ పరీక్ష మరియు సమగ్ర ఆరోగ్య విశ్లేషణ కోసం తగినంత సమయం కేటాయించబడుతుంది.",
  },
  {
    id: "faq-3",
    question_en: "Are the herbal oils and medicines authentically prepared?",
    question_te: "ఔషధ తైలాలు మరియు మందులు ప్రామాణికమైనవేనా?",
    answer_en: "All medicated oils, decoctions (kashayams), and herbal formulations utilized in our therapy rooms are prepared following authentic classical Ayurvedic texts and Keraliya traditional pharmacopeias, sourced from certified GMP-compliant Ayurvedic pharmacies.",
    answer_te: "అవును, మా వద్ద ఉపయోగించే అన్ని ఔషధ తైలాలు, కషాయాలు శాస్త్రీయ కేరళ ఆయుర్వేద సంప్రదాయాల ప్రకారం తయారు చేసిన అత్యుత్తమ ప్రమాణాలు గలవి.",
  },
  {
    id: "faq-4",
    question_en: "Can I submit my medical reports or scans through the appointment form?",
    question_te: "అపాయింట్మెంట్ ఫారమ్ ద్వారా వైద్య నివేదికలను పంపవచ్చా?",
    answer_en: "For patient privacy and healthcare data protection, we do NOT ask for or accept sensitive medical reports over public web forms or general WhatsApp chats. Please bring your physical reports and prescriptions with you directly to your in-person consultation with Dr. Khaja Mastan.",
    answer_te: "రోగుల గోప్యత మరియు భద్రత దృష్ట్యా, వెబ్‌సైట్ ఫారం ద్వారా మెడికల్ రిపోర్టులు పంపవద్దు. మీ పాత నివేదికలను నేరుగా సంప్రదింపుల సమయానికి తీసుకురావలెను.",
  },
  {
    id: "faq-5",
    question_en: "How long does a typical Panchakarma therapy session take?",
    question_te: "ఒక పంచకర్మ చికిత్సకు ఎంత సమయం పడుతుంది?",
    answer_en: "Depending on the prescribed therapy (such as Shirodhara, Abhyanga-Swedana, or Kizhi), each single session typically lasts between 45 to 90 minutes. A full Panchakarma cycle is customized as 7, 14, or 21 days based on the patient's constitution and condition.",
    answer_te: "శిరోధార, అభ్యంగనం లేదా కిళి వంటి ప్రక్రియను బట్టి ఒక్కో సెషన్ 45 నుండి 90 నిమిషాలు పడుతుంది. పూర్తి చికిత్సా కాలం 7, 14 లేదా 21 రోజుల పాటు డాక్టర్ గారి సలహా మేరకు ఉంటుంది.",
  },
];
