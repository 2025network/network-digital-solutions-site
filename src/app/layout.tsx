import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Network Digital Solutions | Professional Websites That Grow Your Business",
    template: "%s | Network Digital Solutions",
  },
  description:
    "Network Digital Solutions provides Website Design Nigeria services, professional website development, business website design, and industry-focused websites that convert visitors into customers.",
  keywords: [
    "Network Digital Solutions",
    "Website Design Nigeria",
    "Professional Website Development",
    "Business Website Design",
    "Travel Agency Website Design",
    "Hospital Website Design",
    "Church Website Design",
    "website packages",
    "SEO setup",
    "website maintenance",
  ],
  openGraph: {
    title: "Network Digital Solutions",
    description:
      "Professional website development, business website design, and portfolio-driven marketing websites for businesses and organizations.",
    url: "https://www.networkdigitalsolutions.com",
    siteName: "Network Digital Solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
