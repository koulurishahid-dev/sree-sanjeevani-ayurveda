"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  AdminAuthProvider,
  useAdminAuth,
} from "@/context/AdminAuthContext";
import {
  LayoutDashboard,
  CalendarCheck,
  Stethoscope,
  BookOpen,
  Star,
  Settings,
  History,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAdminAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-forest-800">
        <div className="flex items-center gap-3 font-bold text-sm">
          <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
          <span>Verifying administrator access...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-forest-950 flex flex-col items-center justify-center p-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-forest-900 text-emerald-300 flex items-center justify-center font-bold text-2xl border border-emerald-500/30">
          🔒
        </div>
        <h2 className="text-2xl font-bold font-heading text-white">
          Authentication Required
        </h2>
        <p className="text-xs sm:text-sm text-emerald-200/80 max-w-sm">
          Please sign in with your clinic administrator credentials to access patient appointments and management controls.
        </p>
        <Link
          href="/admin/login"
          className="px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm shadow-emerald transition-colors"
        >
          Go to Admin Sign In
        </Link>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/admin/services", label: "Treatments & Services", icon: Stethoscope },
    { href: "/admin/articles", label: "Articles & Videos", icon: BookOpen },
    { href: "/admin/testimonials", label: "Testimonials", icon: Star },
    { href: "/admin/settings", label: "Hours & Clinic Info", icon: Settings },
    { href: "/admin/staff", label: "Staff Accounts", icon: Users },
    { href: "/admin/audit", label: "Audit Log", icon: History },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-[#173524] text-white px-4 py-3 flex items-center justify-between border-b border-[#C8901E]/40 sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center border border-[#C8901E]/60 overflow-hidden shrink-0">
            <Image
              src="/logo.png"
              alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-heading font-semibold text-base text-[#FAF5EA]">Sree Sanjeevani</span>
        </div>

        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 rounded-lg text-[#F4EBD9] hover:bg-[#1F3D2B]"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Executive Sidebar (Deep Forest Green + Gold Hairline Accents) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-[#173524] via-[#1B3A28] to-[#132B1D] text-white flex flex-col justify-between border-r border-[#C8901E]/30 shadow-xl transition-transform duration-200 md:static md:translate-x-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-5 border-b border-[#C8901E]/25">
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#FAF5EA] p-0.5 flex items-center justify-center border border-[#C8901E]/70 shadow-sm overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading font-semibold text-lg text-[#FAF5EA] leading-tight truncate">
                  Sree Sanjeevani
                </h2>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#E5B94C] font-semibold">
                  Clinic Portal
                </p>
              </div>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="p-3.5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "bg-[#C8901E]/20 text-[#FAF5EA] font-semibold border border-[#C8901E]/45 shadow-xs"
                      : "text-[#F4EBD9]/75 hover:bg-white/[0.06] hover:text-[#FAF5EA] border border-transparent"
                  }`}
                >
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#E5B94C]" />
                  )}
                  <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#E5B94C]" : "text-[#E5B94C]/65"}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#C8901E]/25 space-y-3 bg-[#12281B]/60">
          <div className="px-3 py-2.5 rounded-xl bg-white/[0.05] border border-[#C8901E]/25 text-xs flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#C8901E]/20 border border-[#C8901E]/50 flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-[#E5B94C]" />
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-[#FAF5EA] truncate">{user.name}</div>
              <div className="text-[10px] text-[#E5B94C]/85 uppercase tracking-wider truncate">
                {user.role.replace("_", " ")}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-[#F4EBD9] text-xs font-semibold border border-[#C8901E]/25 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#E5B94C]" />
              <span>Live Site</span>
            </Link>

            <button
              onClick={() => logout()}
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-700/60 text-rose-100 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Container */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Executive Header Bar */}
        <header className="bg-[#FAF5EA]/95 backdrop-blur-md border-b border-[#C8901E]/30 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-semibold font-heading text-[#173524] leading-tight truncate">
              Sree Sanjeevani Administration
            </h1>
            <p className="text-xs text-[#8C6A2F] font-medium truncate">
              Nellore Outpatient &amp; Keraliya Panchakarma Department
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#173524] bg-[#EEF3EA] px-3.5 py-1.5 rounded-full border border-[#C8901E]/35 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#2F5D3A] animate-pulse" />
              <span>Live Sync Active</span>
            </div>
            <Link
              href="/admin/appointments"
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#173524] hover:bg-[#1F3D2B] text-[#FAF5EA] border border-[#C8901E]/50 text-xs font-semibold inline-flex items-center transition-colors shadow-sm"
            >
              Manage Bookings
            </Link>
          </div>
        </header>

        <div className="p-4 sm:p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AdminAuthProvider>
  );
}
