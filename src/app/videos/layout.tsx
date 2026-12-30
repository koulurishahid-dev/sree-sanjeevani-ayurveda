import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Videos & Health Tips",
  description:
    "Educational Ayurvedic health videos, therapy insights, and official YouTube channel (@khajamastan966) from Nellore.",
  alternates: { canonical: "/videos" },
  openGraph: { url: "/videos" },
};

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
