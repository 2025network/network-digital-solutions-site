"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type AdminLead = {
  id: string;
  createdAt: string;
  formType: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  serviceNeeded: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

function formatDate(value: string) {
  if (!value) return "Unknown";
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function csvEscape(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

export function LeadsDashboard({ leads }: { leads: AdminLead[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [formType, setFormType] = useState("All");

  const formTypes = useMemo(
    () => ["All", ...Array.from(new Set(leads.map((lead) => lead.formType).filter(Boolean)))],
    [leads],
  );

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase();

    return leads
      .filter((lead) => formType === "All" || lead.formType === formType)
      .filter((lead) => {
        if (!term) return true;

        return [
          lead.name,
          lead.businessName,
          lead.phone,
          lead.email,
          lead.serviceNeeded,
          lead.message,
          lead.formType,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term);
      });
  }, [formType, leads, search]);

  const stats = useMemo(() => {
    return formTypes
      .filter((type) => type !== "All")
      .map((type) => ({
        type,
        count: leads.filter((lead) => lead.formType === type).length,
      }));
  }, [formTypes, leads]);

  function exportCsv() {
    const headers = [
      "Date",
      "Name",
      "Business Name",
      "Phone",
      "Email",
      "Service Needed",
      "Message",
      "Form Type",
    ];
    const rows = filteredLeads.map((lead) => [
      formatDate(lead.createdAt),
      lead.name,
      lead.businessName,
      lead.phone,
      lead.email,
      lead.serviceNeeded,
      lead.message,
      lead.formType,
    ]);
    const csv = [headers, ...rows].map((row) => row.map((value) => csvEscape(value)).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "network-digital-solutions-leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">
            Admin Dashboard
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#071225]">Leads</h1>
          <p className="mt-2 text-slate-600">Newest enquiries are shown first.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-md bg-violet-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#071225]"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-md border border-slate-300 px-5 py-3 text-sm font-bold text-[#071225] transition hover:bg-slate-100"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Total Leads</p>
          <p className="mt-2 text-3xl font-black text-[#071225]">{leads.length}</p>
        </div>
        {stats.map((stat) => (
          <div key={stat.type} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{stat.type}</p>
            <p className="mt-2 text-3xl font-black text-violet-700">{stat.count}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_280px]">
        <input
          className="rounded-md border border-slate-300 bg-white px-4 py-3 outline-none focus:border-violet-600"
          placeholder="Search by name, business, phone, email, service, message..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          className="rounded-md border border-slate-300 bg-white px-4 py-3 outline-none focus:border-violet-600"
          value={formType}
          onChange={(event) => setFormType(event.target.value)}
        >
          {formTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[1100px] w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-[0.14em] text-slate-600">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Business Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Service Needed</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Form Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="align-top">
                <td className="px-4 py-4 text-slate-600">{formatDate(lead.createdAt)}</td>
                <td className="px-4 py-4 font-semibold text-[#071225]">{lead.name}</td>
                <td className="px-4 py-4">{lead.businessName || "-"}</td>
                <td className="px-4 py-4">{lead.phone}</td>
                <td className="px-4 py-4">{lead.email || "-"}</td>
                <td className="px-4 py-4">{lead.serviceNeeded}</td>
                <td className="max-w-sm px-4 py-4 leading-6">{lead.message}</td>
                <td className="px-4 py-4">
                  <span className="rounded-md bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                    {lead.formType}
                  </span>
                </td>
              </tr>
            ))}
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-slate-500">
                  No leads match your search or filter.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
