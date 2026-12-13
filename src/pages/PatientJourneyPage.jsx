import React from 'react';
import { Link } from '../lib/router.jsx';
import { PATIENT_JOURNEY_STEPS } from '../data/clinicData.js';
import PhotoSlot from '../components/PhotoSlot.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';

export default function PatientJourneyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-teal-900/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Calm, Predictable Private Care · Dublin 2 [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#134E4A] sm:text-5xl">
          Patient Journey &amp; Pre-Visit Preparation
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          From minimal-data online scheduling to direct post-visit clinical support, every step is designed to respect your privacy, time, and clinical safety.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PATIENT_JOURNEY_STEPS.map((item) => (
          <article
            key={item.step}
            className="rounded-2xl border border-teal-900/15 bg-white p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#134E4A] px-3 py-1 text-xs font-bold text-white tabular-nums">
                STAGE {item.step}
              </span>
              <span className="text-xs font-bold text-[#0F766E]">{item.timing}</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-[#134E4A]">{item.title}</h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#334155]">{item.detail}</p>
          </article>
        ))}
      </div>

      <section className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="rounded-2xl bg-[#CCFBF1]/40 p-8 lg:col-span-6">
          <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
            What to Bring to Your Appointment
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[#134E4A]">
            <li>Photo ID for new-patient medical record verification.</li>
            <li>A list of regular prescription medicines, supplements, and topical dermatology creams.</li>
            <li>Recent blood test reports or GP referral letters where available.</li>
            <li>Clean skin without heavy foundation if attending for dermoscopy or skin imaging.</li>
            <li>Allow 45 to 60 minutes including calm arrival at Merrion Square East.</li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: Quiet private waiting lounge & discreet exit access, 42 Merrion Square East, Dublin 2]"
            alt="Quiet private waiting lounge photo placeholder at Merrion Square Dublin 2"
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-bold text-[#134E4A]">
          Frequently Asked Patient Questions
        </h2>
        <div className="mt-6">
          <FaqAccordion />
        </div>
      </section>

      <div className="mt-12 text-center">
        <Link
          href="/contact#booking-form"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-8 text-base font-bold text-white hover:bg-[#9F1239]"
        >
          Book Your Consultation Online
        </Link>
      </div>
    </div>
  );
}
