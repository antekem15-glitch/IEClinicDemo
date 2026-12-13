import React from 'react';
import { Link } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Republic of Ireland · Companies Act 2014 &amp; E-Commerce Regulations 2003
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
          Legal Notice &amp; Corporate Disclosures
        </h1>

        <div className="mt-6 rounded-xl border border-[#BE123C]/30 bg-rose-50 p-4 text-sm font-semibold text-[#9F1239]">
          DEMO DISCLOSURE: {CLINIC.name} is a fictional demonstration clinic. Replace all [DEMO] Companies Registration Office (CRO), Medical Council (IMC), VAT, address, and contact details with verified corporate and clinician records prior to live launch.
        </div>

        <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm tabular-nums">
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Registered Company Name</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.name}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Legal Form &amp; Registration</dt>
            <dd className="text-[#334155] sm:col-span-2">
              Private Company Limited by Shares (LTD), registered in the Republic of Ireland [DEMO]
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">CRO Number</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.croNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Irish VAT Number</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.vatNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Registered Clinic Office</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.registeredOffice}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Medical Regulatory Framework</dt>
            <dd className="text-[#334155] sm:col-span-2">
              Medical Practitioners Act 2007 · Medical Council of Ireland (Kingram House, Kingram Place, Dublin 2) · HPRA guidance on prescription-only medicines [DEMO]
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#134E4A]">Direct Telephone &amp; Email</dt>
            <dd className="space-y-1 text-[#334155] sm:col-span-2">
              <p>
                Reception:{' '}
                <a href={CLINIC.phoneReceptionHref} className="font-bold text-[#0F766E] underline">
                  {CLINIC.phoneReception}
                </a>
              </p>
              <p>
                Post-Procedure Line:{' '}
                <a href={CLINIC.phonePostOpHref} className="font-bold text-[#BE123C] underline">
                  {CLINIC.phonePostOp}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${CLINIC.emailGeneral}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailGeneral}
                </a>
              </p>
            </dd>
          </div>
        </dl>

        <section className="mt-8 space-y-4 text-base leading-relaxed text-[#334155]">
          <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
            Consumer Rights, Cancellation &amp; Medical Advertising Ethics (Ireland)
          </h2>
          <p>
            Consumer service agreements in Ireland are governed by the <strong>Consumer Rights Act 2022</strong> and the <strong>European Union (Consumer Information, Cancellation and Other Rights) Regulations 2013 (S.I. No. 484/2013)</strong>, including statutory 14-day cancellation rights where applicable for distance contracts alongside our 24-hour clinical appointment rescheduling policy.
          </p>
          <p>
            In compliance with Irish Revenue guidelines, qualifying medical care consultations are VAT-exempt while purely cosmetic aesthetic procedures carry 23% Irish VAT. Consistent with Irish medical ethics and HPRA rules, this website does not advertise prescription-only medicines or publish patient outcome testimonials.
          </p>
          <div className="flex flex-wrap gap-4 pt-3 text-sm">
            <Link href="/privacy" className="font-bold text-[#0F766E] underline underline-offset-4">
              Privacy &amp; Health Data Policy (EU GDPR &amp; Irish DPA 2018)
            </Link>
            <Link href="/accessibility" className="font-bold text-[#0F766E] underline underline-offset-4">
              Accessibility Statement (WCAG 2.2 AA)
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
