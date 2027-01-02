"use client";

import React, { useState, useEffect } from "react";
import {
  UserPlus,
  Users,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Power,
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { clinicStore } from "@/lib/store";

interface StaffAccount {
  id: string;
  full_name: string;
  email: string;
  password: string;
  role: "super_admin" | "clinic_manager" | "receptionist";
  is_active: boolean;
  created_at: string;
}

const STAFF_KEY = "ssav_staff_accounts_v1";

const ROLE_LABELS: Record<StaffAccount["role"], string> = {
  super_admin: "Super Admin",
  clinic_manager: "Clinic Manager",
  receptionist: "Receptionist",
};

export default function AdminStaffPage() {
  const { user } = useAdminAuth();
  const [staff, setStaff] = useState<StaffAccount[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<StaffAccount["role"]>("receptionist");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STAFF_KEY);
      if (raw) setStaff(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const persist = (list: StaffAccount[]) => {
    setStaff(list);
    try {
      localStorage.setItem(STAFF_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanEmail = email.trim().toLowerCase();
    if (fullName.trim().length < 2) {
      setError("Please enter the staff member's full name.");
      return;
    }
    if (!cleanEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (
      cleanEmail === "admin@sreesanjeevani.com" ||
      staff.some((s) => s.email.toLowerCase() === cleanEmail)
    ) {
      setError("An account with this email already exists.");
      return;
    }

    const newMember: StaffAccount = {
      id: "stf-" + Math.random().toString(36).slice(2, 9),
      full_name: fullName.trim(),
      email: cleanEmail,
      password,
      role,
      is_active: true,
      created_at: new Date().toISOString(),
    };

    persist([newMember, ...staff]);
    await clinicStore.recordAuditEvent({
      admin_email: user?.email || "admin@sreesanjeevani.com",
      action: "STAFF_ADDED",
      entity_type: "StaffAccount",
      entity_id: newMember.email,
      details: { full_name: newMember.full_name, role: newMember.role },
    });

    setFullName("");
    setEmail("");
    setPassword("");
    setRole("receptionist");
    setSuccess(`${newMember.full_name} added! They can now sign in at /admin/login.`);
    setTimeout(() => setSuccess(null), 4000);
  };

  const toggleActive = async (id: string) => {
    const updated = staff.map((s) =>
      s.id === id ? { ...s, is_active: !s.is_active } : s
    );
    persist(updated);
    const target = updated.find((s) => s.id === id);
    if (target) {
      await clinicStore.recordAuditEvent({
        admin_email: user?.email || "admin@sreesanjeevani.com",
        action: target.is_active ? "STAFF_ENABLED" : "STAFF_DISABLED",
        entity_type: "StaffAccount",
        entity_id: target.email,
        details: { full_name: target.full_name },
      });
    }
  };

  const removeStaff = async (member: StaffAccount) => {
    const updated = staff.filter((s) => s.id !== member.id);
    persist(updated);
    await clinicStore.recordAuditEvent({
      admin_email: user?.email || "admin@sreesanjeevani.com",
      action: "STAFF_REMOVED",
      entity_type: "StaffAccount",
      entity_id: member.email,
      details: { full_name: member.full_name },
    });
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold font-heading text-forest-900 flex items-center gap-2">
          <Users className="w-6 h-6 text-forest-900" />
          <span>Staff Accounts Management</span>
        </h2>
        <p className="text-xs sm:text-sm text-forest-700 mt-1">
          Add receptionists or clinic managers who can sign in to the Staff Dashboard and manage appointments.
        </p>
      </div>

      {/* Add Staff Form */}
      <form
        onSubmit={handleAddStaff}
        className="bg-white p-6 sm:p-8 rounded-card border border-ivory-300 shadow-sm space-y-5"
      >
        <h3 className="text-base font-bold font-heading text-forest-900 flex items-center gap-2 pb-2 border-b border-ivory-200">
          <UserPlus className="w-4 h-4 text-turmeric-600" />
          <span>Add New Staff Member</span>
        </h3>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3.5 rounded-xl bg-forest-50 border border-forest-200 text-forest-900 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh (Reception)"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. reception@sreesanjeevani.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1">
              Password * (min 6 chars)
            </label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Create login password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1">
              Role *
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as StaffAccount["role"])}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
            >
              <option value="receptionist">Receptionist</option>
              <option value="clinic_manager">Clinic Manager</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="min-h-[46px] px-6 rounded-full bg-forest-900 hover:bg-forest-950 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-emerald"
          >
            <UserPlus className="w-4 h-4 text-turmeric-400" />
            <span>Add Staff Account</span>
          </button>
        </div>
      </form>

      {/* Staff Directory */}
      <div className="bg-white rounded-card border border-ivory-300 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-ivory-200 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold font-heading text-forest-900 whitespace-nowrap">
            Active &amp; Added Staff ({staff.length + 1})
          </h3>
          <span className="text-xs text-forest-600">Stored locally until Supabase is connected</span>
        </div>

        <div className="divide-y divide-ivory-200">
          {/* Primary Admin (protected) */}
          <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-ivory-50/60">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-sm text-forest-950 whitespace-nowrap">
                  Dr. K. Khaja Mastan (Admin)
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-forest-50 border border-forest-200 text-forest-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-3 h-3 shrink-0" />
                  <span>Super Admin</span>
                </span>
              </div>
              <p className="text-xs text-forest-700">admin@sreesanjeevani.com</p>
            </div>
            <span className="text-xs font-semibold text-forest-700 whitespace-nowrap shrink-0">
              Primary Account
            </span>
          </div>

          {staff.length === 0 ? (
            <div className="p-8 text-center text-sm text-forest-600">
              No additional staff accounts added yet. Use the form above to add receptionists or managers.
            </div>
          ) : (
            staff.map((member) => (
              <div
                key={member.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-sm text-forest-950">
                      {member.full_name}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-turmeric-50 border border-turmeric-300 text-forest-950">
                      {ROLE_LABELS[member.role]}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        member.is_active
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-rose-50 text-rose-800 border-rose-200"
                      }`}
                    >
                      {member.is_active ? "Active" : "Disabled"}
                    </span>
                  </div>
                  <p className="text-xs text-forest-700">{member.email}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleActive(member.id)}
                    className="min-h-[36px] px-3 rounded-full border border-ivory-300 hover:bg-ivory-100 text-xs font-semibold text-forest-900 inline-flex items-center gap-1"
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{member.is_active ? "Disable" : "Enable"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeStaff(member)}
                    className="min-h-[36px] px-3 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-semibold text-rose-800 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
