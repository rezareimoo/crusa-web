"use client";

import { useState } from "react";
import Link from "next/link";
import PickupForm from "@/components/PickupForm";
import Header from "@/components/Header";
import ParticleBackground from "@/components/ParticleBackground";
import StructuredData from "@/components/StructuredData";
import MetroCityList from "@/components/MetroCityList";
import FaqAccordion from "@/components/FaqAccordion";
import { faqPageSchema } from "@/lib/faq-schema";
import { Analytics } from "@vercel/analytics/react";

const FAQ_ITEMS = [
  {
    question:
      "Do you offer electronics recycling and data destruction across all of Georgia?",
    answer:
      "Yes. We provide data destruction and sanitization, free IT equipment pickup, and responsible electronics recycling for businesses across Georgia. Free for qualifying business pickups; minimums vary by location.",
  },
  {
    question: "What regions of Georgia do you serve?",
    answer:
      "We serve business clients wherever they are in Georgia, from our Suwanee facility. Pickups are scheduled around your location and volume rather than fixed routes. Current clients include businesses in Atlanta, Marietta, Alpharetta, Roswell, Sandy Springs, Decatur, Vinings, Johns Creek, Duluth, Lawrenceville and Suwanee.",
  },
  {
    question:
      "Are your data destruction and recycling practices compliant with industry standards?",
    answer:
      "Our processes align with HIPAA, SOX, GLBA, and FACTA requirements and NIST SP 800-88 Rev. 2 guidelines where applicable; your compliance team should confirm fit for your specific obligations. We provide a serialized certificate of destruction for every data-bearing device and an audit report for each pickup. Our facility holds R2v3 certification. For full certification details, see our certificates page.",
    link: { text: "certificates page", href: "/certificates" },
  },
  {
    question: "Is pickup available for businesses outside the Atlanta area?",
    answer:
      "Yes. Free IT equipment pickup is available statewide in Georgia. Free for qualifying business pickups; minimums vary by location. Pickups are scheduled around your location and volume; contact us or submit a pickup request to arrange service at your location.",
  },
] as const;

const ASSET_TYPES = [
  "Desktops, laptops, servers",
  "Storage devices and networking equipment",
  "Monitors, printers, phones, and peripherals",
  "End-of-life or surplus IT and electronics",
] as const;

export default function GeorgiaServiceArea() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.crusallc.com/service-area/georgia",
    url: "https://www.crusallc.com/service-area/georgia",
    name: "Business Electronics Recycling Across Georgia",
    description:
      "Business electronics recycling, data destruction and IT asset disposition wherever your business is in Georgia, from our R2v3-certified facility in Suwanee.",
    isPartOf: {
      "@type": "WebSite",
      name: "Computer Recyclers USA",
      url: "https://www.crusallc.com",
    },
    about: {
      "@type": "Service",
      name: "Electronics Recycling & Data Destruction",
      provider: {
        "@id": "https://www.crusallc.com/#organization",
      },
      areaServed: {
        "@type": "State",
        name: "Georgia",
      },
    },
    breadcrumb: {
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
          name: "Service Area",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Georgia",
          item: "https://www.crusallc.com/service-area/georgia",
        },
      ],
    },
  };

  const faqStructuredData = faqPageSchema(FAQ_ITEMS);

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={pageStructuredData} />
      <StructuredData data={faqStructuredData} />
      <Header currentPage="services" />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-16 sm:py-20 overflow-hidden">
        <ParticleBackground />
        <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Business Electronics Recycling Across Georgia
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              Statewide service from our R2v3-certified facility in Suwanee.
              Outside metro Atlanta, pickups are routed around your location and
              volume. Free for qualifying business pickups; minimums vary by
              location.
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

      {/* Where we serve */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            Where We Serve in Georgia
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-10">
            We serve business clients wherever they are in Georgia. Pickups are
            scheduled around your location and volume, not a fixed route, so
            contact us with your address and we&apos;ll confirm scheduling and
            minimums.
          </p>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-green text-center mb-4">
            Cities we serve
          </h3>
          <MetroCityList />
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Outside these cities? We serve clients elsewhere in Georgia too;
            contact us with your location.
          </p>
        </div>
      </section>

      {/* Pickup outside metro Atlanta */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Pickup Outside Metro Atlanta
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            Outside metro Atlanta, pickups are scheduled around your location
            and volume rather than a fixed route. Pickup minimums depend on your
            location, so send us your address and volume and we&apos;ll confirm.
            You can also drop off equipment at our Suwanee facility, 3644
            Burnette Road, Mon–Fri 9:30AM–4:30PM ET.
          </p>
        </div>
      </section>

      {/* Services available across Georgia */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Services Available Across Georgia
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Data destruction, IT asset value recovery, data center
              decommissioning, free pickup, and responsible recycling—statewide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 sm:gap-8">
            <Link
              href="/services/data-destruction"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border border-gray-100 md:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-green-darker group-hover:text-primary-green-dark transition-colors">
                Data destruction & sanitization
              </h3>
              <p className="text-gray-600 mb-6">
                NIST SP 800-88 Rev. 2 physical shredding or logical sanitization under R2v3 Appendix B. Serialized certificate of destruction for every data-bearing device and an audit report per pickup. Available statewide.
              </p>
              <span className="inline-flex items-center text-primary-green-darker font-semibold group-hover:translate-x-1 transition-transform">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link
              href="/services/it-asset-value-recovery"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border border-gray-100 md:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-green-darker group-hover:text-primary-green-dark transition-colors">
                IT asset value recovery
              </h3>
              <p className="text-gray-600 mb-6">
                Configuration-based estimate before pickup, certified data handling, and remarketing. Paid after audit, or before pickup in select cases.
              </p>
              <span className="inline-flex items-center text-primary-green-darker font-semibold group-hover:translate-x-1 transition-transform">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link
              href="/services/data-center-decommissioning"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border border-gray-100 md:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-green-darker group-hover:text-primary-green-dark transition-colors">
                Data center decommissioning
              </h3>
              <p className="text-gray-600 mb-6">
                Full asset testing and enterprise data sanitization or shredding for servers, storage, and networking. Based in Suwanee, GA.
              </p>
              <span className="inline-flex items-center text-primary-green-darker font-semibold group-hover:translate-x-1 transition-transform">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link
              href="/services/free-it-equipment-pickup"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border border-gray-100 md:col-span-2 md:col-start-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-green-darker group-hover:text-primary-green-dark transition-colors">
                Free IT equipment pickup
              </h3>
              <p className="text-gray-600 mb-6">
                Complimentary B2B pickup for businesses and corporate organizations throughout Georgia. Free for qualifying business pickups; minimums vary by location. Processed at our R2v3-certified facility.
              </p>
              <span className="inline-flex items-center text-primary-green-darker font-semibold group-hover:translate-x-1 transition-transform">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link
              href="/services/responsible-electronics-recycling"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border border-gray-100 md:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-green-darker group-hover:text-primary-green-dark transition-colors">
                Responsible electronics recycling
              </h3>
              <p className="text-gray-600 mb-6">
                R2v3-certified facility. Maximized reuse and material recovery, with zero landfill for hazardous materials.
              </p>
              <span className="inline-flex items-center text-primary-green-darker font-semibold group-hover:translate-x-1 transition-transform">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Asset types */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Common Asset Types We Handle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {ASSET_TYPES.map((item) => (
                <div key={item} className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-surface-tint rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-primary-green" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-600">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-6">
              One provider across Georgia simplifies logistics and keeps compliance documentation consistent—whether you have a single pallet or ongoing volume.
            </p>
          </div>
        </div>
      </section>

      {/* Compliance & security */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Compliance & Security
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-10">
              Our practices are designed to support compliance with common regulatory and standards frameworks. Your legal or compliance team should confirm fit for your specific obligations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-surface-tint rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">HIPAA, SOX, GLBA, FACTA, NIST 800-88</h3>
              <p className="text-gray-600 text-sm">Our processes align with HIPAA, SOX, GLBA, and FACTA requirements and follow NIST SP 800-88 Rev. 2 guidelines for media sanitization.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-surface-tint rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Audit reporting</h3>
              <p className="text-gray-600 text-sm">A serialized certificate of destruction for every data-bearing device and an audit report for each pickup, typically delivered within 5–10 business days from pickup.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-surface-tint rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Certificates of destruction</h3>
              <p className="text-gray-600 text-sm">A serialized certificate of destruction for every data-bearing device, with serial numbers and destruction method for due diligence.</p>
            </div>
          </div>

          <p className="text-lg text-gray-600 text-center">
            For facility and program certifications—R2v3, ISO 14001, ISO 9001, ISO 45001—see our{" "}
            <Link href="/certificates" className="text-primary-green-darker hover:text-primary-green-dark font-bold">
              certificates
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
            Georgia Service Area FAQ
          </h2>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            To schedule pickup, arrange data destruction or sanitization, or
            discuss volume and compliance requirements, contact us or schedule
            a pickup below.
          </p>
          <button
            onClick={() => setShowPickupForm(true)}
            className="bg-primary-green hover:bg-primary-green-dark text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
          >
            SCHEDULE FREE PICKUP
          </button>
        </div>
      </section>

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
