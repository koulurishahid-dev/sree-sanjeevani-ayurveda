"use client";

import React, { useState, useEffect } from "react";
import { Service } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Plus, Edit2, Check, X, Stethoscope, Clock, Tag } from "lucide-react";

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);

  const loadServices = async () => {
    const data = await clinicStore.getServices();
    setServices(data);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleToggleActive = async (s: Service) => {
    const updated = { ...s, is_active: !s.is_active };
    await clinicStore.saveService(updated);
    loadServices();
  };

  const handleEdit = (s: Service) => {
    setEditingService({ ...s });
    setIsNew(false);
  };

  const handleAddNew = () => {
    const newSrv: Service = {
      id: "srv-" + Math.random().toString(36).substring(2, 8),
      slug: "new-treatment-" + Math.floor(Math.random() * 1000),
      title_en: "",
      title_te: "",
      summary_en: "",
      summary_te: "",
      description_en: "",
      indications: [],
      category: "Panchakarma",
      duration_mins: 60,
      price_starting: 1000,
      is_active: true,
      display_order: services.length + 1,
    };
    setEditingService(newSrv);
    setIsNew(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    await clinicStore.saveService(editingService);
    setEditingService(null);
    loadServices();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-forest-900">
            Treatments & Services Management
          </h2>
          <p className="text-xs text-forest-600 mt-1">
            Configure active Ayurvedic therapies, session durations, indications, and starting fees.
          </p>
        </div>

        <button
          onClick={handleAddNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-card border border-ivory-300 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs text-forest-900">
          <thead className="bg-ivory-100 border-b border-ivory-300 uppercase tracking-wider text-[11px] text-forest-800 font-bold">
            <tr>
              <th className="px-5 py-4">Treatment Title</th>
              <th className="px-4 py-4">Category</th>
              <th className="px-4 py-4">Duration & Starting Fee</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ivory-200">
            {services.map((srv) => (
              <tr key={srv.id} className="hover:bg-ivory-50/70 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-bold text-sm text-forest-900">{srv.title_en}</div>
                  {srv.title_te && (
                    <div className="text-[11px] text-gold-700 font-medium">{srv.title_te}</div>
                  )}
                  <div className="text-[11px] text-forest-600 mt-0.5 line-clamp-1">{srv.summary_en}</div>
                </td>

                <td className="px-4 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-forest-100 text-forest-800 font-semibold text-[11px]">
                    {srv.category}
                  </span>
                </td>

                <td className="px-4 py-4 whitespace-nowrap">
                  <div>~{srv.duration_mins} mins</div>
                  <div className="font-bold text-forest-700">{formatCurrency(srv.price_starting)}</div>
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      srv.is_active
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : "bg-gray-100 text-gray-700 border border-gray-300"
                    }`}
                  >
                    {srv.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleToggleActive(srv)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        srv.is_active
                          ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {srv.is_active ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      onClick={() => handleEdit(srv)}
                      className="p-1.5 rounded-lg bg-ivory-100 hover:bg-ivory-200 text-forest-800 border border-ivory-300 transition-colors"
                      title="Edit Service"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit / Add Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-xl w-full p-6 sm:p-8 border border-ivory-300 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
              <h3 className="text-lg font-bold font-heading text-forest-900">
                {isNew ? "Add New Ayurvedic Service" : `Edit Service: ${editingService.title_en}`}
              </h3>
              <button
                onClick={() => setEditingService(null)}
                className="p-1 rounded-lg hover:bg-ivory-100 text-forest-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-forest-900 mb-1">Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={editingService.title_en}
                    onChange={(e) => setEditingService({ ...editingService, title_en: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-forest-900 mb-1">Title (Telugu)</label>
                  <input
                    type="text"
                    value={editingService.title_te}
                    onChange={(e) => setEditingService({ ...editingService, title_te: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">URL Slug *</label>
                <input
                  type="text"
                  required
                  value={editingService.slug}
                  onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-forest-900 mb-1">Category</label>
                  <select
                    value={editingService.category}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        category: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                  >
                    <option value="Panchakarma">Panchakarma</option>
                    <option value="Rejuvenation">Rejuvenation</option>
                    <option value="Body Therapy">Body Therapy</option>
                    <option value="Pain Management">Pain Management</option>
                    <option value="Spine Care">Spine Care</option>
                    <option value="Clinical Consultation">Clinical Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-forest-900 mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    value={editingService.duration_mins}
                    onChange={(e) =>
                      setEditingService({ ...editingService, duration_mins: parseInt(e.target.value, 10) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                  />
                </div>

                <div>
                  <label className="block font-bold text-forest-900 mb-1">Starting Fee (₹)</label>
                  <input
                    type="number"
                    value={editingService.price_starting}
                    onChange={(e) =>
                      setEditingService({ ...editingService, price_starting: parseInt(e.target.value, 10) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">Summary (English) *</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.summary_en}
                  onChange={(e) => setEditingService({ ...editingService, summary_en: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                />
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">Detailed Description (English) *</label>
                <textarea
                  rows={3}
                  required
                  value={editingService.description_en}
                  onChange={(e) => setEditingService({ ...editingService, description_en: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                />
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">
                  Indications (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lumbar spondylosis, Sciatica, Neck stiffness"
                  value={editingService.indications.join(", ")}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      indications: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="srv_active"
                  checked={editingService.is_active}
                  onChange={(e) => setEditingService({ ...editingService, is_active: e.target.checked })}
                  className="rounded text-forest-600 focus:ring-gold-400"
                />
                <label htmlFor="srv_active" className="font-semibold text-forest-900">
                  Service is active and visible on public website
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-ivory-200">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-forest-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-bold shadow-sm"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
