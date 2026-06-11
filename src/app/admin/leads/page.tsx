import { readFile } from "fs/promises";
import path from "path";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "../auth";
import { AdminLead, LeadsDashboard } from "./LeadsDashboard";

export const metadata = {
  title: "Admin Leads",
  description: "Network Digital Solutions saved lead enquiries.",
};

export const dynamic = "force-dynamic";

async function readLeads() {
  const leadsPath = path.join(process.cwd(), "data", "leads.json");

  try {
    const content = await readFile(leadsPath, "utf8");
    const leads = JSON.parse(content) as AdminLead[];

    if (!Array.isArray(leads)) {
      return [];
    }

    return leads.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } catch {
    return [];
  }
}

export default async function AdminLeadsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin");
  }

  const leads = await readLeads();

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-950 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <LeadsDashboard leads={leads} />
      </div>
    </main>
  );
}
