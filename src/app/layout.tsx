import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyContactBar from "@/components/layout/StickyContactBar";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sree-sanjeevani-ayurveda.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "Sree Sanjeevani Ayurvedha Vaidyalayam | Dr. Jamal Khan | Nellore",
    template: "%s | Sree Sanjeevani Ayurvedha Vaidyalayam",
  },
  description:
    "Authentic Kerala Panchakarma, pulse diagnosis (Nadi Pariksha), and classical Ayurvedic therapies by Dr. Jamal Khan, B.A.M.S. in Nellore, Andhra Pradesh.",
  keywords: [
    "Ayurvedic clinic in Nellore",
    "Dr. Jamal Khan Nellore",
    "Kerala Panchakarma Chikitsa Nellore",
    "Sree Sanjeevani Ayurvedha Vaidyalayam",
    "Shirodhara Nellore",
    "Ayurveda spine and joint care Andhra Pradesh",
    "Nadi Pariksha Nellore",
    "Elakizhi Kati Vasti Nellore",
  ],
  authors: [{ name: "Dr. Jamal Khan, B.A.M.S." }],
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
    title: "Sree Sanjeevani Ayurvedha Vaidyalayam — Kerala Panchakarma in Nellore",
    description:
      "Pulse-based diagnosis and classical Ayurvedic therapies by Dr. Jamal Khan, B.A.M.S. in Nellore, Andhra Pradesh.",
    url: SITE_URL,
    siteName: "Sree Sanjeevani Ayurvedha Vaidyalayam",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Sree Sanjeevani Ayurvedha Vaidyalayam — Kerala Panchakarma in Nellore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sree Sanjeevani Ayurvedha Vaidyalayam | Nellore",
    description:
      "Authentic Kerala Panchakarma and Nadi Pariksha by Dr. Jamal Khan, B.A.M.S.",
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
    "name": "Sree Sanjeevani Ayurvedha Vaidyalayam",
    "url": SITE_URL,
    "image": `${SITE_URL}/images/og-cover.svg`,
    "sameAs": [
      "https://www.instagram.com/sreesanjveevaniayurveda/"
    ],
    "medicalSpecialty": "Ayurvedic",
    "description": "Authentic Kerala Panchakarma Chikitsa and Classical Ayurvedic Medical Practice in Nellore, Andhra Pradesh.",
    "telephone": "+91-94402-85678",
    "email": "care@sreesanjeevani.in",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Trunk Road, Opposite Children's Park",
      "addressLocality": "Nellore",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "524001",
      "addressCountry": "IN"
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
        "closes": "13:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "17:00",
        "closes": "20:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "09:30",
        "closes": "13:00"
      }
    ],
    "physician": {
      "@type": "Physician",
      "name": "Dr. Jamal Khan",
      "medicalSpecialty": "Ayurveda & Kerala Panchakarma"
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
