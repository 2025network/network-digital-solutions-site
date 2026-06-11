import { randomUUID } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import nodemailer from "nodemailer";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Lead = {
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

const requiredFields = ["name", "phone", "serviceNeeded", "message"] as const;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

async function saveLead(lead: Lead) {
  const dataDir = path.join(process.cwd(), "data");
  const leadsPath = path.join(dataDir, "leads.json");

  await mkdir(dataDir, { recursive: true });

  let leads: Lead[] = [];
  try {
    const existing = await readFile(leadsPath, "utf8");
    leads = JSON.parse(existing) as Lead[];
    if (!Array.isArray(leads)) {
      leads = [];
    }
  } catch {
    leads = [];
  }

  leads.unshift(lead);
  await writeFile(leadsPath, `${JSON.stringify(leads, null, 2)}\n`, "utf8");
}

async function sendLeadEmail(lead: Lead) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;
  const receiver = process.env.LEAD_RECEIVER_EMAIL || "networkdigitalsolution2026@gmail.com";

  if (!host || !port || !user || !pass || !from) {
    return { sent: false, reason: "SMTP is not configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to: receiver,
    subject: `New lead: ${lead.formType}`,
    text: [
      `Form Type: ${lead.formType}`,
      `Name: ${lead.name}`,
      `Business Name: ${lead.businessName || "Not provided"}`,
      `Email: ${lead.email || "Not provided"}`,
      `Phone: ${lead.phone}`,
      `Service Needed: ${lead.serviceNeeded}`,
      `Preferred Date: ${lead.preferredDate || "Not provided"}`,
      `Preferred Time: ${lead.preferredTime || "Not provided"}`,
      "",
      "Message:",
      lead.message,
    ].join("\n"),
  });

  return { sent: true };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const missing = requiredFields.filter((field) => !clean(body[field]));

    if (missing.length > 0) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 },
      );
    }

    const lead: Lead = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      formType: clean(body.formType) || "Website Enquiry",
      name: clean(body.name),
      businessName: clean(body.businessName),
      email: clean(body.email),
      phone: clean(body.phone),
      serviceNeeded: clean(body.serviceNeeded),
      preferredDate: clean(body.preferredDate),
      preferredTime: clean(body.preferredTime),
      message: clean(body.message),
    };

    await saveLead(lead);

    try {
      const email = await sendLeadEmail(lead);
      if (!email.sent) {
        return NextResponse.json({
          success: true,
          message: "Lead saved successfully. Email was skipped because SMTP is not configured.",
          emailSent: false,
        });
      }
    } catch (error) {
      console.error("Lead email failed", error);
      return NextResponse.json({
        success: true,
        message: "Lead saved successfully. Email notification failed.",
        emailSent: false,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Lead saved successfully and email notification sent.",
      emailSent: true,
    });
  } catch (error) {
    console.error("Lead submission failed", error);
    return NextResponse.json(
      { success: false, error: "Unable to process lead submission." },
      { status: 500 },
    );
  }
}
