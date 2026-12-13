import React from 'react';
import { Link } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';

export default function ThankYouView({ submission, onReset }) {
  return (
    <section
      aria-labelledby="clinic-thank-you-heading"
      className="rounded-2xl border border-[#0F766E]/35 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-slate-200 pb-5">
        <span className="inline-block rounded-full bg-[#CCFBF1] px-3.5 py-1 text-xs font-bold tracking-wide text-[#134E4A] uppercase tabular-nums">
          Request Received · Reference {submission.referenceId}
        </span>
        <h2
          id="clinic-thank-you-heading"
          className="mt-3 font-serif text-2xl font-bold text-[#134E4A] sm:text-3xl"
        >
          Thank You, {submission.fullName}. Your Consultation Request Is Logged.
        </h2>
        <p className="mt-2 text-base text-[#334155]">
          {submission.mode === 'demo-fallback'
            ? 'Demo Pipeline Confirmation: Your request passed full server-side validation, origin verification, and clinical desk routing in graceful demo mode (no external clinic EHR connected yet).'
            : 'Your consultation request has been stored securely and assigned to our Merrion Square clinical reception desk.'}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#FAFAFA] p-5 sm:grid-cols-3 tabular-nums">
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Reference ID</dt>
          <dd className="mt-1 text-base font-bold text-[#134E4A]">{submission.referenceId}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Assigned Clinical Desk</dt>
          <dd className="mt-1 text-base font-bold text-[#0F766E]">{submission.routingQueue}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Confirmation Target</dt>
          <dd className="mt-1 text-base font-bold text-[#134E4A]">{submission.responseSla}</dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-[#CCFBF1]/30 p-5">
          <h3 className="font-serif text-lg font-bold text-[#134E4A]">What Happens Next</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Our Merrion Square reception desk confirms your preferred appointment window and named IMC-registered doctor.</li>
            <li>You receive a written fee and Irish VAT confirmation together with our secure pre-visit medical intake checklist.</li>
            <li>If you opted in to reminders, you receive a discreet SMS or email reminder 24 hours before your visit.</li>
          </ol>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-serif text-lg font-bold text-[#134E4A]">
            What to Bring to Merrion Square
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Photo ID and a current list of prescription medications or topical creams.</li>
            <li>Recent blood test results or GP referral letters if relevant to your consultation.</li>
            <li>Clean skin without heavy makeup if attending for dermatology or facial assessment.</li>
            <li>Your private health insurance policy details if requesting an outpatient medical receipt.</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
        <a
          href={CLINIC.phoneReceptionHref}
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#134E4A] px-5 text-sm font-bold text-white tabular-nums hover:bg-[#0F3D3A]"
        >
          Reception Desk: {CLINIC.phoneReception}
        </a>
        <Link
          href="/team"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/40"
        >
          Meet Our Doctors
        </Link>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[52px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#334155] hover:bg-slate-50"
          >
            Submit Another Request
          </button>
        ) : null}
      </div>
    </section>
  );
}
