"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PickupForm from "@/components/PickupForm";
import Header from "@/components/Header";
import ParticleBackground from "@/components/ParticleBackground";
import ServiceAreaCallout from "@/components/ServiceAreaCallout";
import { Analytics } from "@vercel/analytics/react";

export default function Home() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="home" />

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 sm:py-24 md:py-28 lg:py-32 overflow-hidden"
      >
        <ParticleBackground />
        <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Georgia Computer Recycling,{" "}
              <span className="text-primary-green underline decoration-brand-lime decoration-4 underline-offset-8">
                Data Destruction & IT Asset Disposition
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-6 sm:mb-8 px-2">
              R2v3-certified ITAD for Georgia businesses — certified data
              destruction, logical data sanitization, and value recovery on
              retired IT assets. Free pickup statewide. Free for qualifying
              business pickups; minimums vary by location.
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

      {/* Trust Bar — light bg so R2 image (white matting) reads cleanly */}
      <section className="bg-white text-gray-900 border-y border-gray-200/80 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
              <Link
                href="https://sustainableelectronics.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block shrink-0"
              >
                <Image
                  src="/r2v3.jpg"
                  alt="R2v3 certification"
                  width={100}
                  height={50}
                  className="animate-pulse-gentle h-[50px] w-auto sm:h-[60px] object-contain"
                />
              </Link>
              <div>
                <div className="text-base sm:text-lg font-bold text-primary-green">
                  R2v3-Certified Data Destruction
                </div>
                <div className="text-xs sm:text-sm text-gray-600">
                  Secure • Compliant • Reliable
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-lg sm:text-xl text-primary-green">
                    5M+
                  </div>
                  <div className="text-gray-600 text-xs">Devices Processed</div>
                </div>
                <div>
                  <div className="font-bold text-lg sm:text-xl text-primary-green">
                    700+
                  </div>
                  <div className="text-gray-600 text-xs">Businesses Served</div>
                </div>
              </div>
              <div className="text-gray-600 text-xs mt-1">Since 2004</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our ITAD Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Certified data destruction, IT asset value recovery, data center
              decommissioning, free equipment pickup, and responsible recycling
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8">
            <Link
              href="/services/data-destruction"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer sm:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg
                  className="w-8 h-8 text-primary-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                Data Destruction & Sanitization
              </h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                NIST SP 800-88 Rev. 2 physical shredding or logical
                sanitization under R2v3 Appendix B—choose the path that fits your media and reuse
                goals.
              </p>
              <div className="flex items-center text-primary-green font-semibold group-hover:text-primary-green-dark transition-colors">
                Learn More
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
              </div>
            </Link>

            <Link
              href="/services/it-asset-value-recovery"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer sm:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg
                  className="w-8 h-8 text-primary-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                IT Asset Value Recovery
              </h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                Get an estimate based on your equipment configuration before
                pickup, then recover value through secure, certified
                remarketing.
              </p>
              <div className="flex items-center text-primary-green font-semibold group-hover:text-primary-green-dark transition-colors">
                Learn More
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
              </div>
            </Link>

            <Link
              href="/services/data-center-decommissioning"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer sm:col-span-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg
                  className="w-8 h-8 text-primary-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                Data Center Decommissioning
              </h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                Full asset testing and enterprise data sanitization or
                shredding for servers, storage, and network equipment.
              </p>
              <div className="flex items-center text-primary-green font-semibold group-hover:text-primary-green-dark transition-colors">
                Learn More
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
              </div>
            </Link>

            <Link
              href="/services/free-it-equipment-pickup"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer sm:col-span-2 lg:col-start-2"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg
                  className="w-8 h-8 text-primary-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                Free IT Equipment Pickup
              </h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                Complimentary pickup for businesses and corporate organizations
                throughout Georgia, regardless of condition. Convenient scheduling
                aligned with your operations. Free for qualifying business pickups; minimums vary by location.
              </p>
              <div className="flex items-center text-primary-green font-semibold group-hover:text-primary-green-dark transition-colors">
                Learn More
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
              </div>
            </Link>

            <Link
              href="/services/responsible-electronics-recycling"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer sm:col-span-2 sm:col-start-2 lg:col-start-auto"
            >
              <div className="w-16 h-16 bg-surface-tint rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-lime/40 transition-colors">
                <svg
                  className="w-8 h-8 text-primary-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-green transition-colors">
                Responsible Electronics Recycling
              </h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                Environmentally responsible recycling of electronic equipment
                with documented downstream tracking and zero landfill for
                hazardous materials.
              </p>
              <div className="flex items-center text-primary-green font-semibold group-hover:text-primary-green-dark transition-colors">
                Learn More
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
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Why Choose Computer Recyclers USA?
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-4 sm:mb-6 px-2 sm:px-0">
                Serving Georgia businesses with reliable data
                destruction, responsible electronics recycling, and IT Asset
                Disposition (ITAD) services.
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-3 px-2 sm:px-0">
                Looking for{" "}
                <Link
                  href="/computer-recycling-atlanta"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  computer recycling in Atlanta
                </Link>
                ? We pick up from businesses across the metro area.
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 px-2 sm:px-0">
                Need drives destroyed? See{" "}
                <Link
                  href="/services/hard-drive-shredding"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  hard drive shredding in Atlanta
                </Link>{" "}
                or our{" "}
                <Link
                  href="/services/data-destruction"
                  className="text-primary-green hover:text-primary-green-dark font-semibold"
                >
                  data destruction services
                </Link>
                .
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-surface-tint rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-4 h-4 text-primary-green"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      R2v3-Certified Facility
                    </h3>
                    <p className="text-gray-600">
                      Our facility meets the highest industry standards for
                      responsible recycling and data security.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-surface-tint rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-4 h-4 text-primary-green"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Comprehensive Compliance
                    </h3>
                    <p className="text-gray-600">
                      Documented chain of custody and NIST SP 800-88 Rev. 2
                      sanitization supporting HIPAA, SOX, GLBA, and FACTA
                      requirements. Serialized certificate of destruction for
                      every data-bearing device.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-surface-tint rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-4 h-4 text-primary-green"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Enterprise Support
                    </h3>
                    <p className="text-gray-600">
                      Dedicated account manager, 24–48 hour scheduled pickup,
                      and audit reporting within 5–10 business days.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-surface-deep rounded-2xl p-6 sm:p-8 text-white">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center lg:text-left">
                  Our Certifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-primary-green">
                        R2
                      </span>
                    </div>
                    <div className="font-semibold">R2v3 Certified</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-xl font-bold text-primary-green">
                        ISO
                      </span>
                    </div>
                    <div className="font-semibold">Multiple ISO Standards</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-xl font-bold text-primary-green">
                        B
                      </span>
                    </div>
                    <div className="font-semibold leading-tight">
                      R2v3 Appendix B — Data Sanitization
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="pt-8 sm:pt-10 pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              Serving All of Georgia
            </h2>
            <ServiceAreaCallout />
          </div>
        </div>
      </section>

      {/* Pickup Form Modal */}
      {showPickupForm && (
        <div
          className="fixed inset-0 z-[999999] flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-200 ease-out"
          style={{ animation: "fadeIn 200ms ease-out forwards" }}
        >
          <div
            className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto transition-all duration-200 ease-out transform"
            style={{ animation: "scaleIn 200ms ease-out 50ms both" }}
          >
            <button
              onClick={() => setShowPickupForm(false)}
              className="absolute top-4 right-4 z-10 bg-gray-900/80 text-white rounded-full p-2 shadow-lg hover:bg-gray-900/100 transition-all duration-200"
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
            <PickupForm />
          </div>
        </div>
      )}
      <Analytics />
    </div>
  );
}
