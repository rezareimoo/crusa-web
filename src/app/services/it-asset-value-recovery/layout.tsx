import type { Metadata } from "next";

const PAGE_URL = "https://www.crusallc.com/services/it-asset-value-recovery";

export const metadata: Metadata = {
  title: "IT Asset Value Recovery Georgia | Computer Recyclers USA",
  description:
    "IT asset value recovery and remarketing in Georgia. Estimate before pickup, certified data sanitization, audits and certificates, payment after audit or upfront.",
  keywords: [
    "IT asset value recovery",
    "IT asset recovery Georgia",
    "ITAD Atlanta",
    "IT asset remarketing",
    "sell used servers",
    "used IT equipment buyback",
    "IT asset disposition Georgia",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "IT Asset Value Recovery & Remarketing in Georgia",
    description:
      "Guided estimates before pickup and expert retirement planning to maximize value. Certified data handling, audits, certificates of recycling, and flexible payment.",
    url: PAGE_URL,
    siteName: "Computer Recyclers USA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.crusallc.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Computer Recyclers USA - IT Asset Value Recovery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Asset Value Recovery Georgia | ITAD Remarketing",
    description:
      "Estimate before pickup, R2v3 data sanitization, audits and certificates, then remarketing. Paid after audit or, in select cases, before pickup.",
    images: ["https://www.crusallc.com/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function ItAssetValueRecoveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
