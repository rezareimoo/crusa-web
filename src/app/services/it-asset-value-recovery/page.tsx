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

const PAGE_URL = "https://www.crusallc.com/services/it-asset-value-recovery";

const processSteps = [
  {
    title: "Guided Estimate",
    description:
      "Our team helps you gather the configuration details that drive value, from make and model to CPU, memory, and storage, then quotes an estimated value before anything leaves your site.",
  },
  {
    title: "Pickup",
    description:
      "Once you approve the estimate, our team picks up your equipment and transports it to our R2v3-certified facility in Suwanee, GA.",
  },
  {
    title: "Secure Data Handling",
    description:
      "Every data-bearing device is sanitized under R2v3 Appendix B, or physically destroyed when your policy requires it.",
  },
  {
    title: "Audit & Certificates",
    description:
      "Each asset is audited by serial number. You receive audit reports and certificates of recycling, plus a serialized certificate of destruction for every data-bearing device.",
  },
  {
    title: "Remarketing & Payment",
    description:
      "Assets are prepared for remarketing, and you are paid the recovered value according to the terms agreed before pickup.",
  },
];

const valueEquipment = [
  "Rack, blade, and tower servers",
  "Business laptops and desktops",
  "Switches, routers, and firewalls",
  "Storage arrays, SAN, and NAS",
  "Processors, memory, and components",
  "Enterprise hard drives and SSDs (sanitized)",
];

const estimateDetails = [
  "Make and model",
  "Processor (CPU) model and count",
  "Memory (RAM) installed",
  "Storage type and capacity",
  "Quantity of each configuration",
  "Condition, age, and whether units power on",
];

const planningPoints = [
  {
    title: "Retire at the Right Time",
    description:
      "IT equipment loses resale value as it ages. We help you time retirements so assets reach the secondary market while they still command strong prices.",
  },
  {
    title: "Plan Efficient Pickups",
    description:
      "We help you group retirements into planned pickups, so equipment moves efficiently instead of sitting idle in a storage room losing value.",
  },
  {
    title: "Choose a Value-Preserving Data Path",
    description:
      "Wherever your policy allows, we recommend certified sanitization over shredding, so drives and complete systems keep their resale value.",
  },
  {
    title: "Keep Systems Complete",
    description:
      "Complete, working systems are typically worth more than stripped ones. We advise you on what to leave in place before pickup.",
  },
];

const faqs = [
  {
    question: "What is IT asset value recovery?",
    answer:
      "IT asset value recovery is the part of IT asset disposition (ITAD) that returns money to your organization for retired equipment that still has resale value. Instead of paying to recycle working servers, laptops, and networking gear, those assets are securely sanitized, audited, and remarketed, and you receive a share of the value.",
  },
  {
    question: "How do you estimate the value of our equipment?",
    answer:
      "Estimates are based on the configuration of your assets: make, model, processor, memory, storage, quantity, and condition. You do not need a perfect inventory to get started. Our team works with you to gather and confirm these details, then provides an estimate before pickup so you know what to expect before equipment leaves your site.",
  },
  {
    question: "Can you help us plan an IT retirement to maximize value?",
    answer:
      "Yes. We use our value recovery expertise to help you plan when and how equipment is retired: timing retirements before values drop, grouping assets into efficient pickups, choosing sanitization over shredding where your policy allows, and keeping systems complete. Good planning is often the biggest factor in how much value you recover.",
  },
  {
    question: "When do we get paid for our IT assets?",
    answer:
      "Payment is normally made after your assets are received and audited at our Suwanee facility. In some special cases we can pay before the pickup occurs, either a percentage of the estimated value or the full estimated value. Payment terms are confirmed with you before pickup.",
  },
  {
    question: "Does data destruction affect how much value we recover?",
    answer:
      "Yes. Drives that are logically sanitized under R2v3 Appendix B can be resold, while shredded drives return scrap value only. Certified sanitization is usually the better choice for value recovery. Physical shredding remains available whenever your policy requires destruction.",
  },
  {
    question: "What happens to equipment that has no resale value?",
    answer:
      "Equipment that cannot be remarketed is recycled responsibly at our R2v3-certified facility with documented downstream tracking and a certificate of recycling, so every asset is accounted for.",
  },
];

function CheckIcon() {
  return (
    <div className="w-5 h-5 bg-surface-tint rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
      <svg
        className="w-3 h-3 text-primary-green"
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

export default function ItAssetValueRecovery() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "IT Asset Value Recovery",
    alternateName: ["IT Asset Remarketing", "ITAD Value Recovery"],
    description:
      "IT asset value recovery in Georgia: configuration-based estimate before pickup, certified data sanitization, serialized audits and certificates of recycling, and remarketing with payment after audit or before pickup in select cases.",
    url: PAGE_URL,
    provider: {
      "@id": "https://www.crusallc.com/#organization",
    },
    areaServed: {
      "@type": "State",
      name: "Georgia",
    },
    serviceType: "IT Asset Disposition (ITAD) and Value Recovery",
    offers: {
      "@type": "Offer",
      description:
        "Configuration-based estimate before pickup; payment after audit, or a percentage or the full estimated value before pickup in select cases",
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
        name: "IT Asset Value Recovery",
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
              <span className="text-primary-green">IT Asset Value Recovery</span>{" "}
              in Georgia
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              Turn retired servers, laptops, and networking equipment into a
              return. Know the estimated value before pickup, with certified
              data security from start to finish.
            </p>
            <div className="flex justify-center px-4">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto max-w-sm sm:max-w-none"
              >
                REQUEST A VALUE ESTIMATE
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
                Recover Value From Retired IT Assets
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Retired IT equipment is not always a cost. Servers, business
                laptops, and network gear often have real resale value. As an
                R2v3-certified IT asset disposition (ITAD) provider, Computer
                Recyclers USA estimates that value up front, protects your data,
                and remarkets eligible assets so the return goes back to your
                organization. You don&apos;t have to figure it out alone: our
                team guides you from gathering asset details to planning the
                retirement itself.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Every asset is handled under our R2v3 Appendix B certification.
                Drives are{" "}
                <Link
                  href="/services/data-sanitization"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  logically sanitized
                </Link>{" "}
                to preserve resale value, or{" "}
                <Link
                  href="/services/hard-drive-shredding"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  shredded
                </Link>{" "}
                when your policy calls for destruction. Retiring a full server
                room? See{" "}
                <Link
                  href="/services/data-center-decommissioning"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  data center decommissioning
                </Link>
                .
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Estimate Before Pickup
                  </h3>
                  <p className="text-gray-600">
                    We help gather the details that drive value
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Certified Data Security
                  </h3>
                  <p className="text-gray-600">
                    R2v3 Appendix B sanitization or shredding
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Audits & Certificates
                  </h3>
                  <p className="text-gray-600">
                    Serialized reports and certificates of recycling
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Flexible Payment
                  </h3>
                  <p className="text-gray-600">
                    After audit, or before pickup in select cases
                  </p>
                </div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <Image
                src="/van-nobg.png"
                alt="Computer Recyclers USA van picking up retired IT assets for value recovery in Georgia"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>

          <div className="mb-16 bg-surface-deep rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Our IT Asset Value Recovery Process
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <div className="w-12 h-12 bg-white text-primary-green-darker rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-brand-lime">{step.title}</h3>
                  <p className="text-ink-inverse-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Expert Retirement Planning for Maximum Value
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-12">
              Our value recovery expertise goes beyond the estimate. We work
              with your team to plan when and how equipment is retired, so you
              recover as much value as possible without disrupting operations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {planningPoints.map((point) => (
                <div
                  key={point.title}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary-green transition-all duration-300"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {point.title}
                  </h3>
                  <p className="text-gray-600">{point.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              How You Get Paid
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-12">
              Payment terms are agreed before pickup, so you know when and how
              the recovered value reaches your organization.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Paid After Audit
                </h3>
                <p className="text-gray-600">
                  Our standard path. Once your equipment arrives at our Suwanee
                  facility, each asset is audited by serial number to confirm
                  its configuration and condition. Value is paid after the audit
                  is complete, with the audit report showing exactly what was
                  received.
                </p>
              </div>
              <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Paid Before Pickup
                </h3>
                <p className="text-gray-600">
                  In some special cases, we can pay before the pickup occurs,
                  either a percentage of the estimated value or the whole
                  estimated value. Ask about advance payment when you request
                  your estimate.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Equipment With Resale Value
              </h2>
              <ul className="space-y-3">
                {valueEquipment.map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <CheckIcon />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-6">
                Equipment without resale value is still accepted and goes
                through{" "}
                <Link
                  href="/services/responsible-electronics-recycling"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  responsible electronics recycling
                </Link>
                .
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                We Help You Build Your Estimate
              </h2>
              <p className="text-gray-600 mb-6">
                You don&apos;t need a perfect inventory to get started. Our
                team works with you to gather the details that drive value:
              </p>
              <ul className="space-y-3">
                {estimateDetails.map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <CheckIcon />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-6">
                Share whatever you have, whether a rough list, a spreadsheet, or
                photos of model labels, and we will help identify
                configurations and fill in the gaps. A more complete picture
                means a more accurate estimate.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Documentation You Receive
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Serialized Audit Report
                </h3>
                <p className="text-gray-600">
                  Make, model, serial number, configuration, and condition for
                  each asset received.
                </p>
              </div>
              <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Certificate of Destruction
                </h3>
                <p className="text-gray-600">
                  Serialized certificate of destruction for every data-bearing
                  device, with sanitization or destruction method recorded by
                  serial number for audit-ready{" "}
                  <Link
                    href="/services/data-destruction"
                    className="text-primary-green hover:text-primary-green-dark font-semibold"
                  >
                    data destruction
                  </Link>{" "}
                  records.
                </p>
              </div>
              <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary-green transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Certificate of Recycling
                </h3>
                <p className="text-gray-600">
                  Confirmation that every asset was remarketed or recycled
                  responsibly through our R2v3-certified process.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              IT Asset Value Recovery FAQs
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
                IT Asset Recovery Across Georgia
              </h2>
              <ServiceAreaCallout>
                Value recovery from our R2v3-certified facility at 3644
                Burnette Road, Suwanee, GA, with{" "}
                <Link
                  href="/services/free-it-equipment-pickup"
                  className="text-primary-green hover:text-primary-green-dark font-bold"
                >
                  free business pickup
                </Link>{" "}
                across Georgia. Free for qualifying business pickups; minimums
                vary by location.
              </ServiceAreaCallout>
            </div>
            <div className="text-center">
              <button
                onClick={() => setShowPickupForm(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                REQUEST A VALUE ESTIMATE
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
