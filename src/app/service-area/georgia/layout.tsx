import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Electronics Recycling & ITAD Across Georgia | Service Area | Computer Recyclers USA",
  description:
    "Business electronics recycling, data destruction and IT asset disposition wherever your business is in Georgia. R2v3 facility in Suwanee. Free for qualifying business pickups.",
  alternates: {
    canonical: "https://www.crusallc.com/service-area/georgia",
  },
  openGraph: {
    title: "Electronics Recycling & ITAD Across Georgia",
    description:
      "Business electronics recycling, data destruction and IT asset disposition wherever your business is in Georgia, from our R2v3-certified facility in Suwanee.",
    url: "https://www.crusallc.com/service-area/georgia",
    siteName: "Computer Recyclers USA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.crusallc.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Computer Recyclers USA - Electronics Recycling & ITAD Across Georgia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electronics Recycling & ITAD Across Georgia",
    description:
      "Business electronics recycling, data destruction and IT asset disposition across Georgia. R2v3-certified facility in Suwanee.",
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

export default function GeorgiaServiceAreaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
