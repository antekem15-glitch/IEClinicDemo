import React from 'react';
import { Link } from '../lib/router.jsx';
import { FEE_ROWS } from '../data/clinicData.js';

export default function FeesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-teal-900/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Irish Revenue VAT Transparency &amp; Med 1 Guidance [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#134E4A] sm:text-5xl">
          Transparent Consultation Fees &amp; Irish VAT Guide
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Under Irish Revenue rules, qualifying medical care delivered by registered medical practitioners is VAT-exempt, whereas purely cosmetic aesthetic treatments carry 23% standard Irish VAT. Every indicative [DEMO] fee below states its VAT classification upfront.
        </p>
      </div>

      {/* Responsive Fee Table */}
      <div className="mt-10 overflow-x-auto rounded-2xl border border-teal-900/15 bg-white shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#134E4A] text-white">
              <th scope="col" className="px-6 py-4 font-bold">Consultation / Clinical Service</th>
              <th scope="col" className="px-6 py-4 font-bold">Fee [DEMO]</th>
              <th scope="col" className="px-6 py-4 font-bold">Irish VAT Treatment</th>
              <th scope="col" className="px-6 py-4 font-bold">Insurer / Revenue Med 1</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FEE_ROWS.map((row) => (
              <tr key={row.service} className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4">
                  <span className="block font-bold text-[#134E4A]">{row.service}</span>
                  <span className="text-xs font-medium text-[#0F766E]">{row.category}</span>
                </td>
                <td className="px-6 py-4 font-bold text-[#134E4A] tabular-nums whitespace-nowrap">
                  {row.feeDemo}
                </td>
                <td className="px-6 py-4 text-[#334155]">{row.vatNote}</td>
                <td className="px-6 py-4 text-[#334155]">{row.taxOrInsurer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Insurance & Med 1 Guidance Cards */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-teal-900/15 bg-white p-8">
          <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
            Irish Private Health Insurance (VHI, Laya, Irish Life Health)
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Because Merrion Square Clinic operates as an independent private practice, patients settle consultation fees directly on the day of visit. For medical consultations (dermatology and private physician visits), we email an itemised receipt showing your doctor’s IMC registration number so you can submit outpatient claims directly through your insurer app.
          </p>
        </section>

        <section className="rounded-2xl bg-[#CCFBF1]/45 p-8">
          <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
            Revenue Med 1 Health Expenses Tax Relief (20%)
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#134E4A]">
            Unreimbursed fees paid for qualifying medical care by an IMC-registered physician are generally eligible for 20% income tax relief via Revenue myAccount (Med 1). Purely cosmetic aesthetic treatments are excluded from Med 1 relief under Revenue guidelines.
          </p>
        </section>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/contact#booking-form"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-8 text-base font-bold text-white hover:bg-[#9F1239]"
        >
          Request Written Fee Quote &amp; Consultation Slot
        </Link>
      </div>
    </div>
  );
}
