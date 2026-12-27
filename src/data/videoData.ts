import { VideoResource } from "@/lib/types";

export const initialVideoResources: VideoResource[] = [
  {
    id: "vid-1",
    title: "Understanding Classical Keraliya Panchakarma & Pulse Assessment",
    title_te: "కేరళ పంచకర్మ చికిత్స విధానం మరియు నాడీ పరీక్ష",
    youtube_id: "dQw4w9WgXcQ", // Safe placeholder embedded ID; easy to update in admin
    description: "An informative walkthrough of how Nadi Pariksha (Pulse Examination) guides Panchakarma therapy planning for individual constitutional balance.",
    category: "Panchakarma Overview",
    is_featured: true,
    display_order: 1,
  },
  {
    id: "vid-2",
    title: "Shirodhara Demonstration: Relieving Stress & Restoring Deep Sleep",
    title_te: "శిరోధార చికిత్సా విధానం: ఒత్తిడి మరియు నిద్రలేమి నివారణ",
    youtube_id: "y6120QOlsfU",
    description: "Detailed perspective on how medicated herbal oils poured over the forehead soothe neurological hyperactivity and reduce tension headaches.",
    category: "Therapy Insight",
    is_featured: true,
    display_order: 2,
  },
  {
    id: "vid-3",
    title: "Daily Joint Mobility & Ergonomics: Ayurvedic Physician's Advice",
    title_te: "కీళ్ల ఆరోగ్యం & సరైన భంగిమ: ఆయుర్వేద వైద్యుల సలహాలు",
    youtube_id: "kJQP7kiw5Fk",
    description: "Practical guidance by Dr. Khaja Mastan on managing cervical stiffness and lower back strain through simple herbal remedies and posture correction.",
    category: "Spine & Joint Health",
    is_featured: false,
    display_order: 3,
  },
  {
    id: "vid-4",
    title: "Ayurvedic Kitchen Herbs for Digestion & Seasonal Immunity",
    title_te: "జీర్ణశక్తి మరియు రోగనిరోధక శక్తిని పెంచే వంటింటి ఆయుర్వేద మూలికలు",
    youtube_id: "3JZ_D3ELwOQ",
    description: "Simple, safe kitchen spices like ginger, cumin, coriander, and turmeric to support digestion and reduce Ama (metabolic toxins).",
    category: "Diet & Kitchen Herbs",
    is_featured: false,
    display_order: 4,
  },
];
