import React, { useState } from 'react';
import { Link } from '../lib/router.jsx';
import { TREATMENTS } from '../data/clinicData.js';

export default function TreatmentTabs() {
  const [activeId, setActiveId] = useState(TREATMENTS[0].id);
  const active = TREATMENTS.find((item) => item.id === activeId) || TREATMENTS[0];

  return (
    <div className="rounded-2xl border border-teal-900/15 bg-white shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Clinical Index Tabs */}
        <div
          role="tablist"
          aria-label="Clinical and aesthetic medicine specialties"
          className="flex flex-col divide-y divide-slate-200 border-b border-slate-200 bg-[#FAFAFA] lg:col-span-4 lg:border-r lg:border-b-0"
        >
          {TREATMENTS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="clinic-treatment-panel"
                onClick={() => setActiveId(item.id)}
                className={`flex min-h-[84px] w-full flex-col justify-center px-6 py-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#134E4A] text-white'
                    : 'bg-transparent text-[#0F172A] hover:bg-[#CCFBF1]/45'
                }`}
              >
                <span
                  className={`text-xs font-bold tracking-wide uppercase ${
                    isSelected ? 'text-[#CCFBF1]' : 'text-[#0F766E]'
                  }`}
                >
                  {item.category}
                </span>
                <span className="mt-1 font-serif text-lg font-bold leading-snug">
                  {item.title}
                </span>
                <span
                  className={`mt-1 text-xs font-medium tabular-nums ${
                    isSelected ? 'text-teal-100' : 'text-[#334155]'
                  }`}
                >
                  {item.duration} · {item.feeSummaryDemo}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Clinical Detail Readout */}
        <div
          id="clinic-treatment-panel"
          role="tabpanel"
          className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8"
        >
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                  {active.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#134E4A] sm:text-3xl">
                  {active.title}
                </h3>
              </div>
              <span className="rounded-full bg-[#CCFBF1] px-3.5 py-1.5 text-xs font-bold text-[#134E4A] tabular-nums">
                {active.feeSummaryDemo}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#334155]">
              {active.summary}
            </p>

            <h4 className="mt-6 font-sans text-xs font-bold tracking-wide text-[#134E4A] uppercase">
              Clinical Protocol &amp; Included Scope
            </h4>
            <ul className="mt-3 space-y-2.5 text-base text-[#0F172A]">
              {active.clinicalScope.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0F766E]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#FAFAFA] p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold text-[#134E4A] uppercase">Irish VAT Classification</dt>
                <dd className="mt-1 text-sm text-[#334155]">{active.vatTreatment}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#134E4A] uppercase">Representative Example</dt>
                <dd className="mt-1 text-sm text-[#334155]">{active.feeExampleDemo}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
            <Link
              href={`/contact?service=${active.id}#booking-form`}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-6 text-sm font-bold text-white transition-colors hover:bg-[#9F1239]"
            >
              Request This Consultation
            </Link>
            <Link
              href={`/treatments#${active.id}`}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/40"
            >
              Read Full Clinical Notes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
