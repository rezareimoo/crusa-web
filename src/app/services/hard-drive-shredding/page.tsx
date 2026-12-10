"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PickupForm from "@/components/PickupForm";
import Header from "@/components/Header";
import ParticleBackground from "@/components/ParticleBackground";
import StructuredData from "@/components/StructuredData";
import ServiceAreaCallout from "@/components/ServiceAreaCallout";
import StatBand from "@/components/StatBand";
import MetroCityList from "@/components/MetroCityList";
import FaqAccordion from "@/components/FaqAccordion";
import { faqPageSchema } from "@/lib/faq-schema";
import { Analytics } from "@vercel/analytics/react";

const FAQ_ITEMS = [
  {
    question:
      "What's the difference between hard drive shredding and data sanitization?",
    answer:
      "Shredding physically destroys the drive, so it has scrap value only. Certified data sanitization erases the drive under R2v3 Appendix B so it can be reused and keep its resale value. If sanitization fails, the drive is physically destroyed.",
  },
  {
    question: "Do you destroy SSDs and laptop drives as well as hard drives?",
    answer:
      "Yes. We destroy desktop, server and laptop hard drives and SSDs. SSDs are physically destroyed with methods suited to solid-state storage under NIST SP 800-88 Rev. 2.",
  },
  {
    question: "Do you degauss hard drives?",
    answer:
      "Yes. Magnetic hard drives are degaussed and then shredded. Degaussing doesn't work on SSDs, so they are shredded.",
  },
  {
    question: "Is there a charge for hard drive shredding?",
    answer:
      "Shredding is included with qualifying business pickups. Shredding-only requests may carry a per-drive charge. Contact us with your drive count for a quote.",
  },
  {
    question: "What does the certificate of destruction include?",
    answer:
      "Each serialized certificate records the make, model, serial number, destruction method and date for every data-bearing device. You also get an audit report for the pickup, typically within 5–10 business days.",
  },
  {
    question: "Can we witness the destruction?",
    answer:
      "Yes. You can watch your drives being destroyed at our Suwanee facility, on request. In limited cases we can perform destruction at your location; contact us to discuss.",
  },
  {
    question: "Do you accept drives that are damaged or don't power on?",
    answer: "Yes. We accept drives and media in any condition.",
  },
  {
    question: "Is pickup free?",
    answer:
      "Free pickup is available for businesses whose project meets the logistics minimum for their location. Minimums vary by location; send us your volume and address and we'll confirm. Pickups are typically scheduled within 24–48 hours.",
  },
  {
    question: "Can individuals drop off hard drives?",
    answer:
      "Yes. Drop off at 3644 Burnette Road, Suwanee, GA 30024, Mon–Fri 9:30AM–4:30PM ET.",
  },
] as const;

const PROCESS_STEPS = [
  {
    title: "Schedule",
    body: "Call 770-840-0805 or use Schedule Pickup. Tell us your drive count and address, and we'll confirm your pickup minimum.",
  },
  {
    title: "Pickup or drop-off",
    body: "Pickups are typically scheduled within 24–48 hours, with early-morning pickups on request. You can also bring drives to our Suwanee facility.",
  },
  {
    title: "Destruction",
    body: "Drives are destroyed at our Suwanee facility under R2v3 Appendix B, with the method matched to media type: hard drives are degaussed and shredded, SSDs are shredded.",
  },
  {
    title: "Documentation",
    body: "You receive a serialized certificate of destruction for every data-bearing device and an audit report for the pickup, typically within 5–10 business days.",
  },
] as const;

const MEDIA_TYPES = [
  {
    title: "Hard drives (desktop, server and laptop)",
    method: "Degaussed, then shredded",
    body: "Degaussing erases the magnetic domains before the drive is physically destroyed, so the shredding step is a second layer of protection.",
  },
  {
    title: "SSDs",
    method: "Shredded",
    body: "Degaussing doesn't work on flash storage, so SSDs are physically destroyed with methods suited to solid-state media under NIST SP 800-88 Rev. 2.",
  },
] as const;

const INDUSTRIES = [
  {
    title: "Healthcare",
    body: "Workstation and server drives holding patient records and other HIPAA-sensitive data.",
  },
  {
    title: "Finance & professional services",
    body: "Drives from banks, advisory firms and practices that store client financial records.",
  },
  {
    title: "Education & government",
    body: "Drives from staff and student devices retired by schools, universities and agencies.",
  },
  {
    title: "Enterprise & SMB",
    body: "Laptop, desktop and server drives from office refreshes and closures of any size.",
  },
] as const;

const CERTIFICATE_IMAGE = "/sample-certificate-of-destruction.png";
const CERTIFICATE_ALT =
  "Sample serialized certificate of destruction from Computer Recyclers USA";

const linkClass =
  "text-primary-green hover:text-primary-green-dark font-semibold";

export default function HardDriveShredding() {
  const [showPickupForm, setShowPickupForm] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  // Close the certificate lightbox on Escape and lock page scroll while open.
  useEffect(() => {
    if (!showCertificate) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowCertificate(false);
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [showCertificate]);

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hard Drive Shredding & Destruction",
    description:
      "Hard drive and SSD shredding and destruction for Atlanta and Georgia businesses. Physical destruction of hard drives, laptop drives and SSDs under R2v3 Appendix B, with a serialized certificate of destruction for every data-bearing device.",
    provider: {
      "@id": "https://www.crusallc.com/#organization",
    },
    areaServed: [
      { "@type": "City", name: "Atlanta" },
      { "@type": "State", name: "Georgia" },
    ],
    serviceType: "Hard Drive Shredding",
    offers: {
      "@type": "Offer",
      description:
        "Physical destruction of hard drives and SSDs with a serialized certificate of destruction and audit reporting",
    },
  };

  const faqStructuredData = faqPageSchema(FAQ_ITEMS);

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.crusallc.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://www.crusallc.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Data Destruction & Sanitization",
        item: "https://www.crusallc.com/services/data-destruction",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Hard Drive & SSD Shredding",
        item: "https://www.crusallc.com/services/hard-drive-shredding",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={serviceStructuredData} />
      <StructuredData data={faqStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <Header currentPage="services" />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-16 sm:py-20 overflow-hidden">
        <ParticleBackground />
        <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              <span className="text-primary-green">
                Hard Drive Shredding & Destruction
              </span>{" "}
              in Atlanta, GA
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              Physical destruction of hard drives, laptop drives and SSDs at our
              R2v3-certified Suwanee facility, about 30 minutes from downtown
              Atlanta, with a serialized certificate of destruction for every
              data-bearing device. Free for qualifying business pickups;
              minimums vary by location.
            </p>
            <div className="flex justify-center px-4">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto max-w-sm sm:max-w-none"
              >
                SCHEDULE FREE PICKUP
              </button>
            </div>
          </div>
        </div>
      </section>

      <StatBand />

      {/* Hard Drive Destruction for Atlanta Businesses */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Hard Drive Destruction for Atlanta Businesses
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  A retired drive still holds readable data until it is
                  destroyed. We handle hard drive destruction and disposal for
                  Atlanta businesses: desktop and server hard drives, laptop
                  drives and SSDs. Every drive is shredded at our R2v3-certified
                  facility at 3644 Burnette Road in Suwanee, with easy access
                  from I-85, I-985 and GA-316.
                </p>
                <p>
                  Drives are accepted in any condition, including drives that
                  are damaged or don&apos;t power on. There&apos;s no maximum
                  volume, so a single box of laptop drives and a full server
                  refresh follow the same documented process.
                </p>
              </div>
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/shredder-nobg.png"
                alt="Hard drive shredding equipment for physical data destruction in Atlanta Georgia"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            How Hard Drive Shredding Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.title}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="w-10 h-10 bg-primary-green rounded-lg flex items-center justify-center mb-4 text-white font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Destroy, and How */}
      <section className="py-16 sm:py-20 bg-surface-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            What We Destroy, and How
          </h2>
          <p className="text-lg text-ink-inverse-muted max-w-3xl mx-auto text-center mb-12">
            NIST SP 800-88 Rev. 2 treats magnetic and flash storage
            differently, so the destruction method depends on the drive.
          </p>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {MEDIA_TYPES.map((media) => (
              <div
                key={media.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6 sm:p-8"
              >
                <h3 className="text-xl font-bold mb-1 text-brand-lime">
                  {media.title}
                </h3>
                <p className="font-semibold text-white mb-3">{media.method}</p>
                <p className="text-ink-inverse-muted">{media.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate of Destruction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Your Certificate of Destruction
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Each serialized certificate of destruction records the make,
                  model, serial number, destruction method and date for every
                  data-bearing device, so you can match each drive in your
                  inventory to its destruction record.
                </p>
                <p>
                  You also receive an audit report for the pickup. Certificates
                  and the audit report typically arrive within 5–10 business
                  days of pickup.
                </p>
              </div>
            </div>
            <figure>
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="block w-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 cursor-zoom-in"
                aria-label="Enlarge sample certificate of destruction"
              >
                <Image
                  src={CERTIFICATE_IMAGE}
                  alt={CERTIFICATE_ALT}
                  width={1984}
                  height={1144}
                  className="w-full h-auto rounded-xl border border-gray-200 shadow-xl hover:border-primary-green transition-colors"
                />
              </button>
              <figcaption className="mt-4 text-sm text-gray-600 text-center">
                Sample certificate (dummy data). Click to enlarge.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Witnessed Destruction */}
      <section
        id="witnessed-destruction"
        className="py-16 sm:py-20 bg-surface-page scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Witnessed Destruction
          </h2>
          <div className="space-y-4 text-lg text-gray-600 max-w-3xl">
            <p>
              Organizations with witness requirements can watch their drives
              being destroyed at our Suwanee facility, on request.
            </p>
            <p>
              Facility processing is the standard path because R2v3 Appendix B
              controls, serialization and reporting are all performed there
              under one audited process.
            </p>
            <p>
              In limited cases, we can perform onsite destruction at your
              location. Contact us to discuss your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Shredding or Sanitization? */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            Shredding or Sanitization?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Shred the drive when
              </h3>
              <p className="text-gray-600">
                The drive has no reuse value, or your policy requires physical
                destruction. A shredded drive has scrap value only.
              </p>
            </div>
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Sanitize the drive when
              </h3>
              <p className="text-gray-600">
                You want to keep its resale value.{" "}
                <Link href="/services/data-sanitization" className={linkClass}>
                  Certified data sanitization
                </Link>{" "}
                erases drives under R2v3 Appendix B so they can be reused. If
                sanitization fails, the drive is physically destroyed.
              </p>
            </div>
          </div>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
            Not sure which path fits? Our{" "}
            <Link href="/services/data-destruction" className={linkClass}>
              data destruction services
            </Link>{" "}
            page compares both.
          </p>
        </div>
      </section>

      {/* Who Uses Our Hard Drive Shredding */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            Who Uses Our Hard Drive Shredding
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.title}
                className="bg-white p-6 rounded-xl border border-gray-100"
              >
                <h3 className="font-bold text-gray-900 mb-2">
                  {industry.title}
                </h3>
                <p className="text-gray-600 text-sm">{industry.body}</p>
              </div>
            ))}
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">
            Our processes align with HIPAA, SOX, GLBA, and FACTA requirements,
            and your compliance team should confirm fit for your specific
            obligations. See our{" "}
            <Link href="/certificates" className={linkClass}>
              certificates
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Metro Atlanta */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            Hard Drive Shredding Across Metro Atlanta
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">
            We pick up drives from businesses throughout metro Atlanta,
            including:
          </p>
          <MetroCityList />
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Outside the metro? We serve businesses across{" "}
            <Link href="/service-area/georgia" className={linkClass}>
              all of Georgia
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Drop-off */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Drop Off Drives in Suwanee
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            Individuals can drop off hard drives, laptop drives and SSDs at our
            facility, 3644 Burnette Road, Suwanee, GA 30024, Mon–Fri
            9:30AM–4:30PM ET. Drop-off is free for IT equipment; TVs are the
            only items that carry a fee.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
            Hard Drive Shredding FAQ
          </h2>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              Pickup & Drop-Off Across Georgia
            </h2>
            <ServiceAreaCallout>
              Free business pickup. Free for qualifying business pickups;
              minimums vary by location. Individuals may drop off at our
              Suwanee facility, 3644 Burnette Road, during business hours
              (Mon–Fri 9:30AM–4:30PM ET).
            </ServiceAreaCallout>
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => setShowPickupForm(true)}
              className="bg-primary-green hover:bg-primary-green-dark text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              SCHEDULE FREE PICKUP
            </button>
          </div>
        </div>
      </section>

      {/* Certificate lightbox */}
      {showCertificate && (
        <div
          className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-all duration-300 ease-out"
          onClick={() => setShowCertificate(false)}
          style={{ animation: "fadeIn 200ms ease-out forwards" }}
          role="dialog"
          aria-modal="true"
          aria-label="Sample certificate of destruction"
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-300 ease-out transform"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "scaleIn 200ms ease-out 50ms both" }}
          >
            <button
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 z-10 bg-gray-900/80 text-white rounded-full p-2 shadow-lg hover:bg-gray-900/100 transition-all duration-200"
              aria-label="Close certificate view"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 pr-12">
                Sample Certificate of Destruction
              </h2>
              <div
                className="relative w-full bg-gray-50 rounded-lg overflow-hidden border border-gray-200"
                style={{ minHeight: "60vh" }}
              >
                <Image
                  src={CERTIFICATE_IMAGE}
                  alt={CERTIFICATE_ALT}
                  fill
                  className="object-contain p-4"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pickup Form Modal */}
      {showPickupForm && (
        <div
          className="fixed inset-0 z-[999999] bg-black/75 backdrop-blur-md transition-all duration-300 ease-out"
          style={{ animation: "fadeIn 300ms ease-out forwards" }}
        >
          <div className="h-full w-full flex items-center justify-center p-0 sm:p-4">
            <div
              className="relative w-full h-full sm:max-w-4xl sm:max-h-[90vh] sm:rounded-2xl overflow-hidden bg-white shadow-2xl transition-all duration-200 ease-out transform"
              style={{ animation: "scaleIn 200ms ease-out 50ms both" }}
            >
              <div className="h-full overflow-y-auto">
                <div className="pb-4 sm:pb-8">
                  <PickupForm onClose={() => setShowPickupForm(false)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <Analytics />
    </div>
  );
}
