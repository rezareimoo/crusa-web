"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PickupForm from "@/components/PickupForm";
import { companyLinks, footerServiceLinks } from "@/lib/service-links";

export default function Footer() {
  const [showPickupForm, setShowPickupForm] = useState(false);

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-surface-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get a Quote or Schedule a Pickup
            </h2>
            <p className="text-lg sm:text-xl text-ink-inverse-muted max-w-3xl mx-auto px-2">
              Join over 700+{" "}
              <Link
                href="/service-area/georgia"
                className="text-brand-lime hover:text-white font-bold underline-offset-4 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep"
              >
                Georgia
              </Link>{" "}
              businesses who trust Computer Recyclers USA for secure data
              destruction, IT equipment pickup, and responsible electronics
              recycling. Free business pickup available throughout Georgia. Free
              for qualifying business pickups; minimums vary by location.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <a href="tel:770-840-0805" className="inline-block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep">
                <div className="w-16 h-16 bg-brand-lime rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-brand-lime-dark transition-colors duration-300 cursor-pointer">
                  <svg
                    className="w-8 h-8 text-surface-deep"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
              </a>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-white mb-2">770-840-0805</p>
              <p className="text-sm text-ink-inverse-muted">Mon-Fri 9:30AM-4:30PM ET</p>
            </div>

            <div className="text-center">
              <a href="mailto:info@crusallc.com" className="inline-block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep">
                <div className="w-16 h-16 bg-brand-lime rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-brand-lime-dark transition-colors duration-300 cursor-pointer">
                  <svg
                    className="w-8 h-8 text-surface-deep"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </a>
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <p className="text-white mb-2">info@crusallc.com</p>
              <p className="text-sm text-ink-inverse-muted">Response within 24 hours</p>
            </div>

            <div className="text-center">
              <a
                href="https://maps.google.com/?q=3644+Burnette+Road,+Suwanee,+GA+30024"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep"
              >
                <div className="w-16 h-16 bg-brand-lime rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-brand-lime-dark transition-colors duration-300 cursor-pointer">
                  <svg
                    className="w-8 h-8 text-surface-deep"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </a>
              <h3 className="text-xl font-bold mb-2">Visit Us</h3>
              <p className="text-white mb-2">3644 Burnette Rd</p>
              <p className="text-white mb-2">Suwanee, GA 30024</p>
              <p className="text-sm text-ink-inverse-muted">
                R2v3-certified facility · Access controlled · CCTV monitored
              </p>
            </div>
          </div>

          <div className="text-center mt-8 sm:mt-12 px-4">
            <button
              onClick={() => setShowPickupForm(true)}
              className="bg-brand-lime hover:bg-brand-lime-dark text-surface-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto max-w-sm sm:max-w-none"
            >
              SCHEDULE FREE PICKUP
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-deep text-white py-8 sm:py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <nav aria-label="Services">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                Services
              </h3>
              <ul className="space-y-2 text-sm text-ink-inverse-muted">
                {footerServiceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                Company
              </h3>
              <ul className="space-y-2 text-sm text-ink-inverse-muted">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Service Areas">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                Service Areas
              </h3>
              <ul className="space-y-2 text-sm text-ink-inverse-muted">
                <li>
                  <Link
                    href="/computer-recycling-atlanta"
                    className="hover:text-white transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                  >
                    Atlanta
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-area/georgia"
                    className="hover:text-white transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                  >
                    Georgia
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-1 lg:justify-end">
              <a
                href="https://web.gwinnettchamber.org/Waste-Management/Computer-Recyclers-USA,-LLC-31291"
                title="Proud member of the Gwinnett Chamber Chairman's Club"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-90 hover:opacity-100 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime rounded-sm"
              >
                <Image
                  src="/Proud-Member-Chairmans-Club-Logo.png"
                  alt="Proud member of the Gwinnett Chamber Chairman's Club"
                  width={80}
                  height={80}
                  className="h-16 w-16 sm:h-20 sm:w-20"
                />
              </a>
              <a
                href="https://www.guidetogwinnett.com/united-states/suwanee/business-creative-services/computer-recyclers-usa?from=badge"
                title="Find me on Guide to Gwinnett"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-90 hover:opacity-100 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime rounded-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://www.guidetogwinnett.com/images/BOG_Nominee_Medallion-0908.jpg"
                  alt="Guide to Gwinnett Best of Gwinnett Nominee"
                  className="h-14 w-auto border-0"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/computer-recyclers-usa-llc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-inverse-muted hover:text-white transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                aria-label="Visit our LinkedIn page"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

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
            <PickupForm onClose={() => setShowPickupForm(false)} />
          </div>
        </div>
      )}
    </>
  );
}
