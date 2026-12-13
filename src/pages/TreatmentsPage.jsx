import React from 'react';
import { Link } from '../lib/router.jsx';
import { TREATMENTS } from '../data/clinicData.js';

export default function TreatmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-teal-900/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Doctor-Led Clinical &amp; Aesthetic Scope · Republic of Ireland [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#134E4A] sm:text-5xl">
          Treatments &amp; Clinical Consultations
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Every treatment pathway begins with a face-to-face clinical assessment by an IMC-registered physician. In line with Irish HPRA and Medical Council standards, prescription-only aesthetic medicines are assessed individually in clinic and never promoted as bundled offers.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {TREATMENTS.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm sm:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                  {item.category} · {item.duration}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#134E4A] sm:text-3xl">
                  {item.title}
                </h2>
              </div>
              <span className="rounded-full bg-[#CCFBF1] px-4 py-1.5 text-sm font-bold text-[#134E4A] tabular-nums">
                {item.feeSummaryDemo}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#334155]">{item.summary}</p>
                <h3 className="mt-6 font-sans text-xs font-bold tracking-wide text-[#134E4A] uppercase">
                  Clinical Protocol &amp; Deliverables
                </h3>
                <ul className="mt-3 space-y-2.5 text-base text-[#0F172A]">
                  {item.clinicalScope.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0F766E]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-xl bg-[#FAFAFA] p-6 lg:col-span-5">
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-bold text-[#134E4A] uppercase">Irish VAT Status</dt>
                    <dd className="mt-1 text-[#334155]">{item.vatTreatment}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-[#134E4A] uppercase">
                      Representative Consultation Scope
                    </dt>
                    <dd className="mt-1 text-[#334155]">{item.feeExampleDemo}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${item.id}#booking-form`}
                    className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-xl bg-[#BE123C] px-5 text-sm font-bold text-white hover:bg-[#9F1239]"
                  >
                    Request Consultation
                  </Link>
                  <Link
                    href="/fees"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-4 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/40"
                  >
                    Fee Guide
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
