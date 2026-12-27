import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./ayurveda-theme.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyContactBar from "@/components/layout/StickyContactBar";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sree-sanjeevani-ayurveda.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "Sree Sanjeevani Ayurvedha Vaidyalayam | Dr. Khaja Mastan | Nellore",
    template: "%s | Sree Sanjeevani Ayurvedha Vaidyalayam",
  },
  description:
    "Authentic Keraliya Panchakarma, pulse diagnosis (Nadi Pariksha), and classical Ayurvedic therapies by Dr. Khaja Mastan, B.A.M.S. in Nellore, Andhra Pradesh. Jamal Khan's treatments are also available.",
  keywords: [
    "Ayurvedic clinic in Nellore",
    "Dr. Khaja Mastan Nellore",
    "Keraliya Panchakarma Chikitsa Nellore",
    "Sree Sanjeevani Ayurvedha Vaidyalayam",
    "Shirodhara Nellore",
    "Ayurveda spine and joint care Andhra Pradesh",
    "Nadi Pariksha Nellore",
    "Elakizhi Kati Vasti Nellore",
  ],
  authors: [{ name: "Dr. Khaja Mastan, B.A.M.S." }],
  creator: "Sree Sanjeevani Ayurvedha Vaidyalayam",
  publisher: "Sree Sanjeevani Ayurvedha Vaidyalayam",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Sree Sanjeevani Ayurvedha Vaidyalayam — Keraliya Panchakarma in Nellore",
    description:
      "Pulse-based diagnosis and classical Ayurvedic therapies by Dr. Khaja Mastan, B.A.M.S. in Nellore, Andhra Pradesh.",
    url: SITE_URL,
    siteName: "Sree Sanjeevani Ayurvedha Vaidyalayam",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Sree Sanjeevani Ayurvedha Vaidyalayam — Keraliya Panchakarma in Nellore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sree Sanjeevani Ayurvedha Vaidyalayam | Nellore",
    description:
      "Authentic Keraliya Panchakarma and Nadi Pariksha by Dr. Khaja Mastan, B.A.M.S.",
    images: ["/images/og-cover.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2F5D3A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness Structured Data JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Sree Sanjeevani Ayurveda Vaidyasala",
    "alternateName": "Sree Sanjeevani Ayurveda Vaidyalayam",
    "url": SITE_URL,
    "image": `${SITE_URL}/images/og-cover.svg`,
    "foundingDate": "2008",
    "paymentAccepted": "Cash",
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "On-site customer parking",
        "value": true
      }
    ],
    "sameAs": [
      "https://www.instagram.com/sreesanjveevaniayurveda/",
      "https://www.youtube.com/@khajamastan966",
      "https://www.justdial.com/Nellore/Sree-Sanjeevani-Ayurveda-Vaidyalayam-Beside-Navatha-Transport-Nellore-Bazar/9999PX861-X861-220415115613-L3C2_BZDET"
    ],
    "medicalSpecialty": "Ayurvedic",
    "description": "Established in 2008, Sree Sanjeevani Ayurveda Vaidyasala (also listed as Sree Sanjeevani Ayurveda Vaidyalayam) is an Ayurvedic hospital and Keraliya Panchakarma treatment center in James Garden, Nellore, Andhra Pradesh.",
    "telephone": "+91-70756-49399",
    "email": "care@sreesanjeevani.in",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Door No. 15/02/12, James Garden, Beside Navata Transport, Opp. Ward Sachivalayam, Near Atmakur Bus Stand, Nellore Bazar, Ramamurthy Nagar",
      "addressLocality": "Nellore",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "524001",
      "addressCountry": "IN"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "97",
      "bestRating": "5"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 14.4426,
      "longitude": 79.9865
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "09:00",
        "closes": "22:30"
      }
    ],
    "physician": {
      "@type": "Physician",
      "name": "Dr. Khaja Mastan",
      "medicalSpecialty": "Ayurveda & Keraliya Panchakarma"
    }
  };

  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory text-forest-900 font-sans overflow-x-hidden selection:bg-turmeric-200 selection:text-forest-950">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <StickyContactBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
