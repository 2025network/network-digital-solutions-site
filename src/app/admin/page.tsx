import { redirect } from "next/navigation";
import { AdminLoginForm } from "./AdminLoginForm";
import { hasAdminCredentials, isAdminAuthenticated } from "./auth";

export const metadata = {
  title: "Admin",
  description: "Network Digital Solutions admin login.",
};

export default async function AdminPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/leads");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16 text-slate-950 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">
            Network Digital Solutions
          </p>
          <h2 className="mt-3 text-4xl font-bold text-[#071225]">Leads Dashboard</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Review website quote requests, consultation bookings, callbacks, and contact messages
            saved from the public website.
          </p>
        </div>
        <AdminLoginForm isConfigured={hasAdminCredentials()} />
      </div>
    </main>
  );
}
