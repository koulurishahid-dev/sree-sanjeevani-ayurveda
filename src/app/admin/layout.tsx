"use client";

import React, { useState } from "react";
import Link from "next/link";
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
          className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-emerald transition-colors"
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
    { href: "/admin/audit", label: "Audit Log", icon: History },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-forest-50/50 flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-forest-950 text-white px-4 py-3 flex items-center justify-between border-b border-forest-800 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-base">
            శ్రీ
          </div>
          <span className="font-heading font-bold text-sm text-white">Admin Panel</span>
        </div>

        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 rounded-lg text-white hover:bg-forest-900"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar (Deep Forest Green & Emerald Accents) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-forest-950 text-white flex flex-col justify-between border-r border-forest-800 transition-transform duration-200 md:static md:translate-x-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-forest-800">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg border-2 border-emerald-400 shadow-emerald">
                శ్రీ
              </div>
              <div>
                <h2 className="font-heading font-bold text-sm text-white leading-tight">
                  Sree Sanjeevani
                </h2>
                <p className="text-[10px] text-emerald-300 font-semibold tracking-wide">
                  Clinic Management
                </p>
              </div>
            </Link>
          </div>

          {/* Nav links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-emerald-600 text-white font-extrabold shadow-emerald"
                      : "text-emerald-100/80 hover:bg-forest-900 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-white" : "text-emerald-400"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-forest-800 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-forest-900/80 border border-forest-800 text-xs text-emerald-200 flex items-center gap-2.5">
            <User className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="truncate">
              <div className="font-bold text-white truncate">{user.name}</div>
              <div className="text-[10px] text-emerald-300/80 truncate">{user.email}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-forest-900 hover:bg-forest-850 text-white text-xs font-bold border border-forest-800"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </Link>

            <button
              onClick={() => logout()}
              className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-800 text-rose-200 text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Admin Header Bar */}
        <header className="bg-white border-b border-emerald-100 px-6 py-4 flex items-center justify-between shadow-xs">
          <div>
            <h1 className="text-lg font-extrabold font-heading text-forest-950">
              Sree Sanjeevani Administration
            </h1>
            <p className="text-xs text-emerald-700 font-semibold">
              Nellore Outpatient & Panchakarma Department
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-900 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>System Active</span>
            </div>
            <Link
              href="/admin/appointments"
              className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-emerald transition-all"
            >
              View Bookings
            </Link>
          </div>
        </header>

        <div className="p-4 sm:p-8">{children}</div>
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
