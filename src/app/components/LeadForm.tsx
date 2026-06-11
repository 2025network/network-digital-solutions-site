"use client";

import { FormEvent, useState } from "react";

type LeadFormProps = {
  title: string;
  buttonLabel: string;
  formType: "Contact Form" | "Website Quote Request" | "Consultation Booking" | "Request Callback";
  showSchedule?: boolean;
};

const initialState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  serviceNeeded: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

export function LeadForm({ title, buttonLabel, formType, showSchedule = false }: LeadFormProps) {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");

  function updateField(field: keyof typeof initialState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setNotice("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, formType }),
      });
      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setNotice(data.error || "Please check the form and try again.");
        return;
      }

      setStatus("success");
      setNotice(data.message || "Your enquiry has been submitted successfully.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setNotice("Unable to submit right now. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#071225]">{title}</h3>
      <input type="hidden" name="formType" value={formType} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <input
          className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
          name="name"
          placeholder="Name *"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
        />
        <input
          className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
          name="businessName"
          placeholder="Business Name"
          value={form.businessName}
          onChange={(event) => updateField("businessName", event.target.value)}
        />
        <input
          className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
        <input
          className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
          name="phone"
          type="tel"
          placeholder="Phone Number *"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          required
        />
      </div>
      <select
        className="mt-4 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
        name="serviceNeeded"
        value={form.serviceNeeded}
        onChange={(event) => updateField("serviceNeeded", event.target.value)}
        required
      >
        <option value="" disabled>Service Needed *</option>
        <option>Website Design</option>
        <option>Website Package</option>
        <option>Managed Website Hosting</option>
        <option>Website Hosting Setup</option>
        <option>Business Email Setup</option>
        <option>E-Commerce Website</option>
        <option>Website Maintenance</option>
        <option>SEO Setup</option>
      </select>
      {showSchedule ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
            name="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={(event) => updateField("preferredDate", event.target.value)}
          />
          <input
            className="rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
            name="preferredTime"
            type="time"
            value={form.preferredTime}
            onChange={(event) => updateField("preferredTime", event.target.value)}
          />
        </div>
      ) : null}
      <textarea
        className="mt-4 min-h-32 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
        name="message"
        placeholder="Message *"
        value={form.message}
        onChange={(event) => updateField("message", event.target.value)}
        required
      />
      <button
        className="mt-5 w-full rounded-md bg-violet-700 px-5 py-3 font-semibold text-white transition hover:bg-[#071225] disabled:cursor-not-allowed disabled:bg-slate-400"
        type="submit"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Sending..." : buttonLabel}
      </button>
      {notice ? (
        <p
          className={`mt-4 rounded-md px-4 py-3 text-sm font-semibold ${
            status === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          }`}
        >
          {notice}
        </p>
      ) : null}
    </form>
  );
}
