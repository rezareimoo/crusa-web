import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hard Drive Shredding & Destruction in Atlanta, GA | Computer Recyclers USA",
  description:
    "Hard drive & SSD shredding and destruction for Atlanta businesses. R2v3 Appendix B, NIST SP 800-88 Rev. 2, serialized certificates. Free qualifying pickup.",
  alternates: {
    canonical: "https://www.crusallc.com/services/hard-drive-shredding",
  },
  openGraph: {
    title: "Hard Drive Shredding & Destruction in Atlanta, GA",
    description:
      "Physical destruction of HDDs, SSDs, and laptop drives under R2v3 Appendix B. NIST SP 800-88 Rev. 2 methods by media type. Serialized certificates of destruction.",
    url: "https://www.crusallc.com/services/hard-drive-shredding",
    siteName: "Computer Recyclers USA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.crusallc.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Computer Recyclers USA - Hard Drive Shredding & Destruction in Atlanta, GA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hard Drive Shredding & Destruction in Atlanta, GA",
    description:
      "HDD & SSD shredding at our R2v3 Appendix B certified Suwanee facility. Serialized certificate of destruction, free qualifying business pickup.",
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

export default function HardDriveShreddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
