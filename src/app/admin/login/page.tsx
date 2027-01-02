"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Lock, Mail, Key, ShieldCheck, AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, login } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      router.push("/admin");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      router.push("/admin");
    } else {
      setError(res.error || "Login failed");
    }
  };

  const handleFillDemo = () => {
    setEmail("admin@sreesanjeevani.com");
    setPassword("Ayurveda@Nellore2026");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-forest-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D9B976_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-sage-300 hover:text-gold-300 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Public Website</span>
        </Link>

        {/* Brand Logo */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-white p-1 mx-auto flex items-center justify-center border border-[#C8901E]/65 shadow-xl overflow-hidden">
            <Image
              src="/logo.png"
              alt="Sree Sanjeevani Ayurveda Vaidyalayam Logo"
              width={64}
              height={64}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold font-heading text-ivory-50 tracking-tight">
            Clinic Administrator Portal
          </h1>
          <p className="text-xs text-sage-300">
            Sree Sanjeevani Ayurvedha Vaidyalayam • Nellore
          </p>
        </div>

        {/* Login Card */}
        <div className="mt-8 bg-forest-900 py-8 px-6 sm:px-10 rounded-card border border-forest-700 shadow-2xl space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-sage-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <span>Administrator Email</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sreesanjeevani.com"
                className="w-full px-4 py-3 rounded-xl bg-forest-950 border border-forest-700 text-ivory-50 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-sage-300 mb-1.5 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-gold-400" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-forest-950 border border-forest-700 text-ivory-50 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-sm shadow-md transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-forest-950" />
                  <span>Sign In to Admin Portal</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Helper Box */}
          <div className="pt-4 border-t border-forest-800 text-center space-y-2">
            <div className="text-[11px] text-sage-300">
              Quick Test / Evaluation Access:
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3.5 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 border border-gold-400/30 text-gold-300 text-xs font-semibold transition-colors"
            >
              Auto-Fill Demo Credentials
            </button>
          </div>
        </div>

        {/* Security watermark */}
        <div className="mt-6 text-center text-xs text-sage-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-gold-400" />
          <span>Restricted Healthcare Staff Area • Nellore AP</span>
        </div>
      </div>
    </div>
  );
}
