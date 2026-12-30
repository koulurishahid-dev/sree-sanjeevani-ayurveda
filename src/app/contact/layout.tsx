import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Clinic address beside Navata Transport, James Garden, Nellore, phone number, OPD timings (Mon–Sat 9 AM–10 PM, Sun 9 AM–10:30 PM), and inquiry form.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
