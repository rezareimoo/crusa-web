import type { Metadata } from "next";

const PAGE_URL =
  "https://www.crusallc.com/services/data-center-decommissioning";

export const metadata: Metadata = {
  title: "Data Center Decommissioning Georgia | Computer Recyclers USA",
  description:
    "Data center decommissioning in Suwanee and Atlanta, GA. Full asset testing, R2v3 enterprise data sanitization or shredding, and IT asset value recovery.",
  keywords: [
    "data center decommissioning",
    "data center decommissioning Atlanta",
    "data center decommissioning Georgia",
    "server decommissioning",
    "data center ITAD",
    "enterprise data sanitization",
    "server recycling Georgia",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Data Center Decommissioning in Georgia",
    description:
      "Server, storage, and network decommissioning from an R2v3-certified ITAD provider in Suwanee, GA. Full asset testing, sanitization or shredding, and value recovery.",
    url: PAGE_URL,
    siteName: "Computer Recyclers USA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.crusallc.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Computer Recyclers USA - Data Center Decommissioning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Center Decommissioning Georgia | Data Center ITAD",
    description:
      "Full asset testing, enterprise data sanitization or shredding, and value recovery. R2v3-certified facility in Suwanee, GA.",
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

export default function DataCenterDecommissioningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
