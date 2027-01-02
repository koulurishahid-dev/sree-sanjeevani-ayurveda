"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface AdminUserSession {
  email: string;
  role: string;
  name: string;
  loginTime: string;
}

interface AdminAuthContextType {
  user: AdminUserSession | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ADMIN_STORAGE_KEY = "ssav_admin_session_v1";

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check local session
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as AdminUserSession;
          // Auto-migrate stale demo session name & role
          if (parsed.email?.toLowerCase() === "admin@sreesanjeevani.com") {
            parsed.name = "Dr. K. Khaja Mastan (Admin)";
            parsed.role = "super_admin";
            localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(parsed));
          }
          setUser(parsed);
        }
      } catch (err) {
        console.warn("Failed to read admin session:", err);
      } finally {
        setLoading(false);
      }
    }
  }, []);

  const login = async (email: string, pass: string) => {
    // If Supabase is configured with Auth
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password: pass,
        });
        if (!error && data.user) {
          const sessionUser: AdminUserSession = {
            email: data.user.email || email,
            role: "super_admin",
            name: data.user.user_metadata?.full_name || "Clinic Administrator",
            loginTime: new Date().toISOString(),
          };
          setUser(sessionUser);
          localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(sessionUser));
          return { success: true };
        }
      } catch (err) {
        console.warn("Supabase Auth failed, checking demo fallback:", err);
      }
    }

    // Check added staff accounts (local store)
    if (typeof window !== "undefined") {
      try {
        const rawStaff = localStorage.getItem("ssav_staff_accounts_v1");
        if (rawStaff) {
          const staffList = JSON.parse(rawStaff) as Array<{
            id: string;
            full_name: string;
            email: string;
            password: string;
            role: string;
            is_active: boolean;
          }>;
          const match = staffList.find(
            (s) =>
              s.email.toLowerCase().trim() === email.toLowerCase().trim() &&
              s.password === pass
          );
          if (match) {
            if (!match.is_active) {
              return {
                success: false,
                error: "This staff account is disabled. Contact the administrator.",
              };
            }
            const sessionUser: AdminUserSession = {
              email: match.email,
              role: match.role,
              name: match.full_name,
              loginTime: new Date().toISOString(),
            };
            setUser(sessionUser);
            localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(sessionUser));
            return { success: true };
          }
        }
      } catch (err) {
        console.warn("Failed reading staff accounts:", err);
      }
    }

    // Default Demo Administrator Credentials for immediate testing
    const demoEmail = process.env.ADMIN_DEMO_EMAIL || "admin@sreesanjeevani.com";
    const demoPassword = process.env.ADMIN_DEMO_PASSWORD || "Ayurveda@Nellore2026";

    if (
      email.toLowerCase().trim() === demoEmail.toLowerCase() &&
      pass === demoPassword
    ) {
      const sessionUser: AdminUserSession = {
        email: demoEmail,
        role: "super_admin",
        name: "Dr. K. Khaja Mastan (Admin)",
        loginTime: new Date().toISOString(),
      };
      setUser(sessionUser);
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(sessionUser));
      return { success: true };
    }

    return {
      success: false,
      error: "Invalid administrator credentials. Please check your email and password.",
    };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn("Supabase signOut error:", err);
      }
    }
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
    }
    router.push("/admin/login");
  };

  return (
    <AdminAuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
}
