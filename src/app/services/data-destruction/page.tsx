"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PickupForm from "@/components/PickupForm";
import Header from "@/components/Header";
import ParticleBackground from "@/components/ParticleBackground";
import StructuredData from "@/components/StructuredData";
import MetroCityList from "@/components/MetroCityList";
import FaqAccordion from "@/components/FaqAccordion";
import { faqPageSchema } from "@/lib/faq-schema";
import { Analytics } from "@vercel/analytics/react";

const PROCESS_STEPS = [
  {
    title: "Schedule",
    body: "Call 770-840-0805 or use Schedule Pickup. Tell us your device count and address, and we'll confirm your pickup minimum.",
  },
  {
    title: "Pickup or drop-off",
    body: "Pickups are typically scheduled within 24–48 hours, with early-morning pickups on request. You can also drop equipment off at our Suwanee facility.",
  },
  {
    title: "Destruction",
    body: "At our Suwanee facility, each data-bearing device is shredded or logically sanitized under R2v3 Appendix B, depending on media type and your reuse goals.",
  },
  {
    title: "Documentation",
    body: "You receive a serialized certificate of destruction for every data-bearing device and an audit report for the pickup, typically within 5–10 business days.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Which data destruction method do I need?",
    answer:
      "It depends on the media type, how sensitive the data is, and whether you want the device to keep reuse value. NIST SP 800-88 Rev. 2 defines three levels: Clear, Purge and Destroy. R2v3 sets the required level of logical sanitization between Clear and Purge.",
  },
  {
    question: "Are you certified for data destruction?",
    answer:
      "Yes. We are R2v3 certified with Appendix B for both physical and logical sanitization, and we also hold ISO 9001, ISO 14001 and ISO 45001 certifications. See our certificates page for details.",
    link: { text: "certificates page", href: "/certificates" },
  },
  {
    question: "What documentation do I get?",
    answer:
      "Every pickup comes with a serialized certificate of destruction for each data-bearing device and an audit report, typically delivered 5–10 business days after pickup.",
  },
  {
    question: "Do you serve businesses outside Atlanta?",
    answer:
      "Yes. We provide data destruction services to businesses across Georgia from our Suwanee facility. Free for qualifying business pickups; minimums vary by location.",
  },
] as const;

const linkClass =
  "text-primary-green hover:text-primary-green-dark font-semibold";

export default function DataDestructionHub() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Certified Data Destruction & Sanitization",
    description:
      "Certified data destruction services for Atlanta and Georgia businesses: NIST SP 800-88 Rev. 2 physical shredding and logical sanitization under R2v3 Appendix B. Certificates and audit reports in 5–10 business days.",
    provider: {
      "@id": "https://www.crusallc.com/#organization",
    },
    areaServed: [
      { "@type": "City", name: "Atlanta" },
      { "@type": "State", name: "Georgia" },
    ],
    serviceType: "Data Destruction",
    offers: {
      "@type": "Offer",
      description:
        "Physical destruction and logical sanitization under R2v3 Appendix B with certificates of destruction and audit reporting",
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
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />
      <StructuredData data={faqStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <Header currentPage="services" />

      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-16 sm:py-20 overflow-hidden">
        <ParticleBackground />
        <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Certified{" "}
              <span className="text-primary-green">
                Data Destruction Services
              </span>{" "}
              in Atlanta & Georgia
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              Choose the right NIST SP 800-88 Rev. 2 path for your media—physical
              shredding or logical sanitization—under R2v3 Appendix B at our
              Suwanee facility, serving businesses across metro Atlanta and
              Georgia.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 px-4">
              <Link
                href="/services/hard-drive-shredding"
                className="bg-primary-green hover:bg-primary-green-dark text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-center"
              >
                Hard Drive Shredding
              </Link>
              <Link
                href="/services/data-sanitization"
                className="bg-white hover:bg-gray-50 text-primary-green border-2 border-primary-green px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg text-center"
              >
                Data Sanitization
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                R2v3 Appendix B — Physical and Logical Sanitization
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Computer Recyclers USA is R2v3 certified under Appendix B—the
                R2v3 process requirement covering data sanitization. Facilities
                certified to Appendix B can be certified for physical
                sanitization, logical sanitization, or both. We hold both.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Method is selected by media type and data sensitivity per NIST
                SP 800-88 Rev. 2, not applied uniformly. NIST defines three
                levels: Clear, Purge, and Destroy. R2v3 sets the required level
                of logical sanitization between NIST Clear and Purge.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    NIST SP 800-88 Rev. 2
                  </h3>
                  <p className="text-gray-600">
                    Clear, Purge, and Destroy—matched to media and sensitivity
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Appendix B Both Paths
                  </h3>
                  <p className="text-gray-600">
                    Physical shredding and logical sanitization in scope
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Certificates & Audit
                  </h3>
                  <p className="text-gray-600">
                    Certificate of destruction and audit report in 5–10
                    business days from pickup
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Built-in Fallback
                  </h3>
                  <p className="text-gray-600">
                    Failed logical sanitization requires physical destruction
                  </p>
                </div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <Image
                src="/shredder-nobg.png"
                alt="R2v3-certified data destruction equipment at Computer Recyclers USA in Suwanee Georgia"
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
            How Our Data Destruction Service Works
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

      {/* What We Destroy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            What We Destroy
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">
            Physical destruction through our{" "}
            <Link href="/services/hard-drive-shredding" className={linkClass}>
              hard drive shredding
            </Link>{" "}
            service covers hard drives, including laptop drives, and SSDs, with
            hard drives degaussed and then shredded.{" "}
            <Link href="/services/data-sanitization" className={linkClass}>
              Certified data sanitization
            </Link>{" "}
            is the path for drives that should keep their resale value.
          </p>
        </div>
      </section>

      {/* Two Paths */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">
              Two Paths — Choose by Outcome
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-12">
              Destroyed drives have scrap value only. Sanitized drives retain
              resale value and can return to reuse. Neither path is framed as
              inherently &quot;safer&quot;—the standard matches method to media
              and risk.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Link
                href="/services/hard-drive-shredding"
                className="block bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300 group"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                  Physical Destruction (Shredding)
                </h3>
                <p className="text-gray-600 mb-6">
                  Hard drive and SSD shredding under R2v3 Appendix B at our
                  Suwanee facility. NIST-approved physical methods by media
                  type. Serialized certificate of destruction for every
                  data-bearing device.
                </p>
                <span className="inline-flex items-center text-primary-green font-semibold">
                  Hard drive shredding in Atlanta
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>

              <Link
                href="/services/data-sanitization"
                className="block bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300 group"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                  Logical Sanitization (Software Erasure)
                </h3>
                <p className="text-gray-600 mb-6">
                  Certified data sanitization under R2v3 Appendix B so devices
                  can be reused. Software erasure between NIST Clear and Purge,
                  with independent verification sampling required by the
                  standard.
                </p>
                <span className="inline-flex items-center text-primary-green font-semibold">
                  Certified data erasure
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            </div>
            <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mt-8">
              Need to watch it happen?{" "}
              <Link
                href="/services/hard-drive-shredding#witnessed-destruction"
                className={linkClass}
              >
                Witnessed destruction
              </Link>{" "}
              is available at our Suwanee facility on request.
            </p>
          </div>
        </div>
      </section>

      {/* What Every Pickup Includes */}
      <section className="py-16 sm:py-20 bg-surface-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
              What Every Pickup Includes
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-brand-lime">
                  Certificate of Destruction
                </h3>
                <p className="text-ink-inverse-muted">
                  Serialized certificate for every data-bearing device—make,
                  model, serial, method, and date as applicable.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-brand-lime">Audit Report</h3>
                <p className="text-ink-inverse-muted">
                  Full reporting for compliance reviews. Typical turnaround is
                  5–10 business days from pickup.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-brand-lime">Standard Fallback</h3>
                <p className="text-ink-inverse-muted">
                  If logical sanitization is unsuccessful, the device must be
                  physically destroyed—built into the standard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
              Certifications & Compliance
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-8">
              Beyond R2v3 Appendix B, Computer Recyclers USA maintains ISO
              9001:2015, ISO 14001:2015, and ISO 45001:2018. Our processes align
              with HIPAA, SOX, GLBA, and FACTA requirements for regulated
              industries; your compliance team should confirm fit for your
              specific obligations.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold text-gray-900">
              {[
                "R2v3 Appendix B",
                "ISO 9001",
                "ISO 14001",
                "ISO 45001",
                "HIPAA",
                "SOX",
                "GLBA",
                "FACTA",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-white border border-gray-200 rounded-lg px-4 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Atlanta & Georgia */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            Data Destruction for Atlanta and Georgia Businesses
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">
            Our data destruction services cover businesses throughout metro
            Atlanta, with every device processed at our Suwanee facility.
            Current clients include businesses in:
          </p>
          <MetroCityList />
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
            Retiring whole computers too? See{" "}
            <Link href="/computer-recycling-atlanta" className={linkClass}>
              computer recycling in Atlanta
            </Link>
            . Outside the metro, we serve businesses across{" "}
            <Link href="/service-area/georgia" className={linkClass}>
              all of Georgia
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
            Data Destruction FAQ
          </h2>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Suwanee facility CTA */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Suwanee Facility — Serving Georgia
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Processing at{" "}
                <strong>3644 Burnette Road, Suwanee, GA 30024</strong>. Free{" "}
                <Link
                  href="/services/free-it-equipment-pickup"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  IT equipment pickup
                </Link>{" "}
                for businesses throughout{" "}
                <Link
                  href="/service-area/georgia"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  Georgia
                </Link>
                . Free for qualifying business pickups; minimums vary by
                location. Sanitized equipment can also return value through{" "}
                <Link
                  href="/services/it-asset-value-recovery"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  IT asset value recovery
                </Link>
                , including full{" "}
                <Link
                  href="/services/data-center-decommissioning"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  data center decommissioning
                </Link>{" "}
                projects.
              </p>
            </div>
            <div className="text-center">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                SCHEDULE FREE PICKUP
              </button>
            </div>
          </div>
        </div>
      </section>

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
