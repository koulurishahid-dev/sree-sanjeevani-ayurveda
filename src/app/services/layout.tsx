import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments & Panchakarma",
  description:
    "Explore classical Ayurvedic consultations, Keraliya Panchakarma therapies, spine and joint care, and rejuvenation programs in Nellore.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
