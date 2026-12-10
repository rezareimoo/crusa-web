import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Destruction Services in Atlanta & Georgia | Computer Recyclers USA",
  description:
    "Certified data destruction services for Atlanta and Georgia businesses: hard drive shredding or logical sanitization under R2v3 Appendix B and NIST SP 800-88 Rev. 2.",
  alternates: {
    canonical: "https://www.crusallc.com/services/data-destruction",
  },
  openGraph: {
    title: "Data Destruction Services in Atlanta & Georgia",
    description:
      "Choose NIST SP 800-88 Rev. 2 physical destruction or logical sanitization. R2v3 Appendix B certified for both. Serving Atlanta and Georgia.",
    url: "https://www.crusallc.com/services/data-destruction",
    siteName: "Computer Recyclers USA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.crusallc.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Computer Recyclers USA - Data Destruction Services in Atlanta & Georgia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Destruction Services in Atlanta & Georgia",
    description:
      "R2v3 Appendix B certified physical shredding and logical sanitization under NIST SP 800-88 Rev. 2. Certificates and audit reports in 5–10 business days.",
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

export default function DataDestructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
