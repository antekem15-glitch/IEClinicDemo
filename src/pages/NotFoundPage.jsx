import React from 'react';
import { Link } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-teal-900/15 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#BE123C] uppercase tabular-nums">
          Error 404 · Page Not Found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
          We could not locate that clinic page.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#334155]">
          The link may have changed or been mistyped. Use the shortcuts below to explore our doctor-led treatments, meet our IMC-registered physicians, or telephone our Merrion Square reception desk.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-6 text-sm font-bold text-white hover:bg-[#9F1239]"
          >
            Return to Clinic Home
          </Link>
          <Link
            href="/team"
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/40"
          >
            Meet Our Doctors
          </Link>
          <a
            href={CLINIC.phoneReceptionHref}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#134E4A] px-5 text-sm font-bold text-white tabular-nums hover:bg-[#0F3D3A]"
          >
            Call Reception: {CLINIC.phoneReception}
          </a>
        </div>
      </div>
    </section>
  );
}
