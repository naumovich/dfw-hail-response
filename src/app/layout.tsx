import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080d19",
};

export const metadata: Metadata = {
  title: "DFW Hail Response | Precision Auto Hail Repair & 100% Insurance Handling",
  description: "Dallas–Fort Worth's premier hail repair specialists. Factory-finish Paintless Dent Repair (PDR), dedicated in-house paint booth, 100% insurance claim concierge, and complimentary wash/vacuum upon completion.",
  keywords: [
    "DFW Hail Repair",
    "Paintless Dent Repair Dallas",
    "Auto Hail Damage Fort Worth",
    "PDR Plano Frisco",
    "Insurance Hail Claim Assistance",
    "Auto Body Paint Booth DFW",
    "Sky Diamond Auto Club",
    "Ceramic Coating Dallas"
  ],
  authors: [{ name: "DFW Hail Response" }],
  openGraph: {
    title: "DFW Hail Response | Precision Auto Hail Repair Specialists",
    description: "Restore your vehicle's factory integrity without the friction. Non-invasive PDR, in-house spray booth, and 100% insurance claim handling.",
    url: "https://dfwhailresponse.com",
    siteName: "DFW Hail Response",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
