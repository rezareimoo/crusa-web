"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PickupForm from "@/components/PickupForm";
import Header from "@/components/Header";
import ParticleBackground from "@/components/ParticleBackground";
import StructuredData from "@/components/StructuredData";
import ServiceAreaCallout from "@/components/ServiceAreaCallout";
import { Analytics } from "@vercel/analytics/react";

const PAGE_URL =
  "https://www.crusallc.com/services/data-center-decommissioning";

const processSteps = [
  {
    title: "Planning & Inventory",
    description:
      "We review your asset list, configurations, volume, and timeline, and agree on the data security path for every device class.",
  },
  {
    title: "Pickup & Transport",
    description:
      "Equipment is picked up and transported to our R2v3 certified facility in Suwanee, GA.",
  },
  {
    title: "Full Asset Testing",
    description:
      "Servers, storage, and network equipment are tested and their configurations recorded by serial number.",
  },
  {
    title: "Sanitize or Shred",
    description:
      "Data-bearing media goes through enterprise data sanitization for reuse, or physical shredding when destruction is required.",
  },
  {
    title: "Reporting & Value Recovery",
    description:
      "You receive serialized audit reports and certificates, and eligible assets are remarketed to recover value.",
  },
];

const equipment = [
  "Rack, blade, and tower servers",
  "Storage arrays, SAN, and NAS systems",
  "Enterprise hard drives and SSDs",
  "Switches, routers, and firewalls",
  "Processors, memory, and add-in cards",
  "Supporting IT and networking hardware",
];

const faqs = [
  {
    question: "What is data center decommissioning?",
    answer:
      "Data center decommissioning is the process of retiring servers, storage, and network equipment from a data center, server room, or colocation space, whether for a consolidation, migration, hardware refresh, or full facility closure. It covers inventory, transport, data destruction, and the reuse or recycling of every asset, with documentation that each step was completed.",
  },
  {
    question: "Should we sanitize or shred data center drives?",
    answer:
      "If your security policy allows it, enterprise data sanitization under R2v3 Appendix B is usually the better choice, because sanitized drives and complete servers keep their resale value. Physical shredding is the right choice when your policy requires destruction, or for any drive that fails sanitization. Many projects use both.",
  },
  {
    question: "Do you test decommissioned equipment?",
    answer:
      "Yes. We offer full asset testing on decommissioned servers, storage, and networking equipment. Testing records each asset's configuration and condition by serial number, which supports accurate reporting and maximizes the value we can recover.",
  },
  {
    question: "Can we recover value from decommissioned data center equipment?",
    answer:
      "Yes. Tested and sanitized enterprise equipment often has strong resale value. Through our IT asset value recovery program, we provide an estimate based on your asset configurations before pickup and pay the recovered value after audit, or in special cases before pickup.",
  },
  {
    question: "Where are you located relative to Atlanta's data centers?",
    answer:
      "Our R2v3 certified facility is at 3644 Burnette Road in Suwanee, GA, the same city as the QTS Suwanee data center campus and within the metro Atlanta data center market. Being local keeps transport short and logistics simple for data centers across Gwinnett County and metro Atlanta.",
  },
];

function CheckIcon() {
  return (
    <div className="w-5 h-5 bg-primary-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
      <svg
        className="w-3 h-3 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

export default function DataCenterDecommissioning() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Data Center Decommissioning",
    alternateName: ["Data Center ITAD", "Server Decommissioning"],
    description:
      "Data center decommissioning in Georgia with full asset testing, R2v3 Appendix B enterprise data sanitization or physical shredding, serialized reporting, and IT asset value recovery.",
    url: PAGE_URL,
    provider: {
      "@id": "https://www.crusallc.com/#organization",
    },
    areaServed: [
      {
        "@type": "State",
        name: "Georgia",
      },
      {
        "@type": "City",
        name: "Atlanta",
      },
      {
        "@type": "City",
        name: "Suwanee",
      },
    ],
    serviceType: "Data Center Decommissioning",
    offers: {
      "@type": "Offer",
      description:
        "Full asset testing, enterprise data sanitization or shredding, and value recovery for decommissioned data center equipment",
    },
  };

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
        name: "Data Center Decommissioning",
        item: PAGE_URL,
      },
    ],
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <StructuredData data={faqStructuredData} />
      <Header currentPage="services" />

      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-16 sm:py-20 overflow-hidden">
        <ParticleBackground />
        <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              <span className="text-primary-green">
                Data Center Decommissioning
              </span>{" "}
              in Georgia
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              <strong>
                Retire servers, storage, and network equipment with a certified
                ITAD partner in Suwanee, GA: full asset testing, enterprise data
                sanitization or shredding, and value recovery.
              </strong>
            </p>
            <div className="flex justify-center px-4">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto max-w-sm sm:max-w-none"
              >
                PLAN YOUR DECOMMISSION
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Local to Georgia&apos;s Data Center Corridor
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Our R2v3 certified facility is in Suwanee, GA, the same city as
                the QTS Suwanee data center campus and part of the metro Atlanta
                data center market. When you decommission a data center, server
                room, or colocation cage in Gwinnett County or metro Atlanta,
                your equipment travels a short distance to a facility certified
                for both physical and logical data sanitization.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Every project combines full asset testing with{" "}
                <Link
                  href="/services/data-sanitization"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  enterprise data sanitization
                </Link>{" "}
                or{" "}
                <Link
                  href="/services/hard-drive-shredding"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  hard drive shredding
                </Link>
                , then returns value on eligible equipment through{" "}
                <Link
                  href="/services/it-asset-value-recovery"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  IT asset value recovery
                </Link>
                .
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Full Asset Testing
                  </h3>
                  <p className="text-gray-600">
                    Configuration and condition recorded per serial number
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Enterprise Sanitization
                  </h3>
                  <p className="text-gray-600">
                    R2v3 Appendix B logical erasure for reuse
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Shredding When Required
                  </h3>
                  <p className="text-gray-600">
                    NIST 800-88 physical destruction of media
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Value Recovery
                  </h3>
                  <p className="text-gray-600">
                    Estimate before pickup, remarketing after audit
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Computer Recyclers USA is an independent ITAD provider and is
                not affiliated with or endorsed by QTS.
              </p>
            </div>

            <div className="relative hidden md:block">
              <Image
                src="/truck-nobg.png"
                alt="Computer Recyclers USA truck for data center decommissioning pickups in Suwanee and Atlanta, Georgia"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>

          <div className="mb-16 bg-primary-green rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Sanitize or Shred? Protect Data and Value
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-3">
                  Enterprise Data Sanitization
                </h3>
                <p className="text-gray-100">
                  Software-based sanitization under R2v3 Appendix B leaves
                  drives, and the servers and arrays they sit in, ready for
                  reuse. It is the better choice for asset value recovery:
                  sanitized enterprise drives can be remarketed, and complete
                  systems are worth more than stripped ones. Any drive that
                  fails sanitization is physically destroyed.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Physical Shredding</h3>
                <p className="text-gray-100">
                  When your policy requires the NIST 800-88 Destroy outcome,
                  hard drives, SSDs, and other media are shredded at our
                  Suwanee facility, with each destroyed drive recorded by serial
                  number. Onsite{" "}
                  <Link
                    href="/services/hard-drive-shredding#onsite-witnessed-destruction"
                    className="underline font-semibold hover:text-gray-200"
                  >
                    witnessed destruction
                  </Link>{" "}
                  is available on request.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Our Data Center Decommissioning Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-12">
              One certified partner from inventory to final certificate, so
              every asset is tracked and accounted for.
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary-green transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary-green text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Equipment We Decommission
              </h2>
              <ul className="space-y-3">
                {equipment.map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <CheckIcon />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Documentation for Your Audit Trail
              </h2>
              <ul className="space-y-3">
                {[
                  "Serialized asset audit and testing report",
                  "Certificate of destruction for every drive, with sanitization or shredding method",
                  "Certificate of recycling for equipment that is not remarketed",
                ].map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <CheckIcon />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-6">
                Processes align with HIPAA, SOX, GLBA, and FACTA requirements.
                Learn more about our{" "}
                <Link
                  href="/services/data-destruction"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  data destruction
                </Link>{" "}
                options and{" "}
                <Link
                  href="/certificates"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  certifications
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Data Center Decommissioning FAQs
            </h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-white border-2 border-gray-200 rounded-xl p-6 open:border-primary-green transition-colors duration-300"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-gray-900">
                    {faq.question}
                    <svg
                      className="w-5 h-5 ml-4 flex-shrink-0 text-primary-green transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <p className="text-gray-600 mt-4">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
                Decommissioning Across Georgia and the Southeast
              </h2>
              <ServiceAreaCallout>
                Based at 3644 Burnette Road, Suwanee, GA, with{" "}
                <Link
                  href="/services/free-it-equipment-pickup"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  business pickup
                </Link>{" "}
                across Georgia and the Southeast. Tell us your timeline and
                asset count, and we will plan the project with you.
              </ServiceAreaCallout>
            </div>
            <div className="text-center">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                PLAN YOUR DECOMMISSION
              </button>
            </div>
          </div>
        </div>
      </section>

      {showPickupForm && (
        <div
          className="fixed inset-0 z-[999999] bg-black bg-opacity-75 backdrop-blur-md transition-all duration-300 ease-out"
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
