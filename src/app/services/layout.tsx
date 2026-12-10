import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our ITAD Services | Computer Recyclers USA",
  description:
    "R2v3-certified ITAD services in Georgia: data destruction, IT asset value recovery, data center decommissioning, free IT pickup, and responsible electronics recycling.",
  openGraph: {
    title: "Our ITAD Services | Computer Recyclers USA",
    description:
      "R2v3-certified ITAD services in Georgia: data destruction, IT asset value recovery, data center decommissioning, free IT pickup, and responsible electronics recycling.",
    url: "https://www.crusallc.com/services",
  },
  twitter: {
    title: "Our ITAD Services | Computer Recyclers USA",
    description:
      "R2v3-certified ITAD services in Georgia: data destruction, IT asset value recovery, data center decommissioning, free IT pickup, and responsible electronics recycling.",
  },
  alternates: {
    canonical: "https://www.crusallc.com/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
