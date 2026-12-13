import React from 'react';
import { Link } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';
import { openCookiePreferences } from '../lib/consentManager.js';

export default function Footer() {
  return (
    <footer className="bg-[#134E4A] text-teal-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Column 1: Irish Corporate & Clinical Governance Details */}
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-bold text-white">{CLINIC.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-teal-100">
              {CLINIC.tagline}. All clinician names, CRO numbers, IMC registrations, and fee figures on this demonstration prototype are fictional [DEMO] entries.
            </p>
            <dl className="mt-6 space-y-2 text-xs text-teal-100 tabular-nums">
              <div>
                <dt className="inline font-bold text-white">Registered Clinic Office: </dt>
                <dd className="inline">{CLINIC.registeredOffice}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Companies Registration Office: </dt>
                <dd className="inline">{CLINIC.croNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Irish VAT Status: </dt>
                <dd className="inline">{CLINIC.vatNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Consulting Hours: </dt>
                <dd className="inline">{CLINIC.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Column 2: Clinical Pathways */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-bold tracking-wide text-[#CCFBF1] uppercase">
              Clinical Care &amp; Team
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/treatments" className="font-medium text-teal-50 underline-offset-4 hover:text-white hover:underline">
                  Treatments &amp; Clinical Scope
                </Link>
              </li>
              <li>
                <Link href="/team" className="font-medium text-teal-50 underline-offset-4 hover:text-white hover:underline">
                  IMC-Registered Doctors &amp; Team
                </Link>
              </li>
              <li>
                <Link href="/fees" className="font-medium text-teal-50 underline-offset-4 hover:text-white hover:underline">
                  Fees, VAT &amp; Med 1 Guide
                </Link>
              </li>
              <li>
                <Link href="/patient-journey" className="font-medium text-teal-50 underline-offset-4 hover:text-white hover:underline">
                  Patient Journey &amp; Preparation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-medium text-teal-50 underline-offset-4 hover:text-white hover:underline">
                  Book Consultation &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Desk & Irish Statutory Links */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-bold tracking-wide text-[#CCFBF1] uppercase">
              Reception Desk &amp; Irish Compliance
            </h2>
            <div className="mt-4 space-y-2.5 text-sm tabular-nums">
              <p>
                <span className="font-bold text-white">Reception &amp; Bookings: </span>
                <a
                  href={CLINIC.phoneReceptionHref}
                  className="font-semibold text-[#CCFBF1] underline underline-offset-4 hover:text-white"
                >
                  {CLINIC.phoneReception}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Post-Procedure Clinical Line: </span>
                <a
                  href={CLINIC.phonePostOpHref}
                  className="font-semibold text-teal-50 underline underline-offset-4 hover:text-white"
                >
                  {CLINIC.phonePostOp}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Email: </span>
                <a
                  href={`mailto:${CLINIC.emailGeneral}`}
                  className="font-semibold text-teal-50 underline underline-offset-4 hover:text-white"
                >
                  {CLINIC.emailGeneral}
                </a>
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-teal-800 pt-5 text-xs font-semibold">
              <li>
                <Link href="/legal-notice" className="text-teal-50 underline underline-offset-4 hover:text-[#CCFBF1]">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-teal-50 underline underline-offset-4 hover:text-[#CCFBF1]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-teal-50 underline underline-offset-4 hover:text-[#CCFBF1]">
                  Accessibility (WCAG 2.2 AA)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="bg-transparent p-0 text-xs font-semibold text-teal-50 underline underline-offset-4 hover:text-[#CCFBF1]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-teal-800 pt-6 text-xs text-teal-100/90">
          <p>
            © 2026 {CLINIC.name}. Republic of Ireland (Companies Act 2014 · Medical Practitioners Act 2007 · EU GDPR · Irish Data Protection Act 2018 · S.I. No. 336/2011 · Consumer Rights Act 2022 · S.I. No. 636/2023). Demonstration prototype only.
          </p>
        </div>
      </div>
    </footer>
  );
}
