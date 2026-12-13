import React from 'react';
import { Link } from '../lib/router.jsx';
import {
  ACCREDITATIONS,
  CLINIC,
  PATIENT_EXPERIENCE_DEMO,
  PATIENT_JOURNEY_STEPS,
  TEAM_MEMBERS,
} from '../data/clinicData.js';
import ConsultationTriageCard from '../components/ConsultationTriageCard.jsx';
import TreatmentTabs from '../components/TreatmentTabs.jsx';
import PhotoSlot from '../components/PhotoSlot.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import BookingForm from '../components/BookingForm.jsx';

export default function HomePage() {
  const featuredDoctors = TEAM_MEMBERS.slice(0, 3);

  return (
    <div>
      {/* HERO: Archetype A 12-Col Editorial Split, Above-the-Fold Clarity */}
      <section className="border-b border-teal-900/10 bg-[#FAFAFA] py-14 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Primary Reading Axis */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Merrion Square, Dublin 2 · IMC-Registered Physicians [DEMO]
              </p>

              <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#134E4A] sm:text-5xl sm:leading-[1.12]">
                Doctor-Led Aesthetic Medicine &amp; Private Consultations in Dublin 2.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#334155]">
                Unhurried 30 to 60 minute appointments with Medical Council of Ireland registered physicians. Whether you need consultant medical dermatology, preventive blood screening, or conservative doctor-assessed aesthetics, every visit starts with an honest clinical evaluation.
              </p>

              {/* Primary + Secondary CTAs (Fitts's Law: min-h-[52px], gap-4 >= 16px) */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#booking-form"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-6 text-base font-bold text-white transition-colors hover:bg-[#9F1239]"
                >
                  Book Doctor Consultation
                </a>
                <Link
                  href="/team"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-6 text-base font-bold text-[#134E4A] transition-colors hover:bg-[#CCFBF1]/45"
                >
                  Meet Our IMC Doctors
                </Link>
              </div>
              <p className="mt-2.5 text-xs font-medium text-[#334155]">
                Direct Merrion Square reception reply within 2 working hours [DEMO SLA] · Transparent VAT-exempt medical vs. 23% VAT cosmetic fees.
              </p>

              {/* Operational Facts Strip (strictly valid <dl>) */}
              <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-teal-900/15 pt-8 sm:grid-cols-3 tabular-nums">
                <div>
                  <dt className="text-xs font-bold text-[#0F766E] uppercase">Clinical Standard</dt>
                  <dd className="mt-1 font-serif text-xl font-bold text-[#134E4A]">
                    100% Doctor-Led
                  </dd>
                  <dd className="mt-1 text-xs text-[#334155]">
                    IMC-registered physicians only [DEMO]
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-bold text-[#0F766E] uppercase">Consultation Time</dt>
                  <dd className="mt-1 font-serif text-xl font-bold text-[#134E4A]">
                    30 to 60 Mins
                  </dd>
                  <dd className="mt-1 text-xs text-[#334155]">
                    Unhurried rooms · Zero sales pressure
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-bold text-[#0F766E] uppercase">Reception SLA</dt>
                  <dd className="mt-1 font-serif text-xl font-bold text-[#134E4A]">
                    &lt; 2 Working Hrs
                  </dd>
                  <dd className="mt-1 text-xs text-[#334155]">
                    Direct Dublin 2 confirmation [DEMO SLA]
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Interactive Consultation Triage Card */}
            <div className="lg:col-span-5">
              <ConsultationTriageCard />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Clinical & Aesthetic Specialties (Interactive Tab Panel) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Clinical Scope &amp; Clear Irish VAT Separation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
                Medical Dermatology, Private Physicians &amp; Conservative Aesthetics
              </h2>
            </div>
            <Link
              href="/fees"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/45"
            >
              View Full Fee &amp; VAT Schedule
            </Link>
          </div>

          <div className="mt-10">
            <TreatmentTabs />
          </div>
        </div>
      </section>

      {/* SECTION 3: Calm Editorial 4-Step Patient Journey & Clinic Environment */}
      <section className="border-y border-teal-900/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Transparent Clinical Pathway
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
                What to Expect From Initial Request to Written Care Plan
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                Private medical care should feel calm, discreet, and predictable. Every appointment follows a documented clinical protocol with clear written fees and direct access to your physician afterwards.
              </p>

              <div className="mt-8">
                <PhotoSlot
                  tag="CLINIC"
                  aspect="4:3"
                  label="[CLINIC PHOTO: Discreet Georgian consulting suite & daylight reception at 42 Merrion Square East, Dublin 2]"
                  alt="Merrion Square Dublin 2 private medical consulting room photo placeholder"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="space-y-6">
                {PATIENT_JOURNEY_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-2xl bg-[#FAFAFA] p-6 border border-teal-900/10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#134E4A] px-3 py-1 text-xs font-bold text-white tabular-nums">
                        STEP {item.step}
                      </span>
                      <span className="text-xs font-bold text-[#0F766E]">{item.timing}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-bold text-[#134E4A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/patient-journey"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#134E4A] px-6 text-sm font-bold text-white hover:bg-[#0F3D3A]"
                >
                  Read Pre-Visit Preparation Checklist
                </Link>
                <a
                  href={CLINIC.phoneReceptionHref}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] tabular-nums hover:bg-[#CCFBF1]/40"
                >
                  Speak With Reception: {CLINIC.phoneReception}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: IMC-Registered Doctors & Spatial-Proximity Governance Badges */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Irish Medical Council Governance · Zero Stock Portraits
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
                Meet the Physicians Who Lead Every Consultation [DEMO]
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-teal-900/20 bg-white px-5 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/45"
            >
              View All 6 Clinicians &amp; Qualifications
            </Link>
          </div>

          {/* Spatial Proximity Regulatory & Clinical Badges */}
          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-[#CCFBF1]/45 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACCREDITATIONS.map((badge) => (
              <div key={badge.code} className="rounded-xl bg-white/90 p-4">
                <dt className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                  {badge.code}
                </dt>
                <dd className="mt-1 font-serif text-base font-bold text-[#134E4A]">
                  {badge.title}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-[#334155]">
                  {badge.detail}
                </dd>
              </div>
            ))}
          </dl>

          {/* 3-Column Uniform 3:4 Doctor Portraits (Miller's Law, Zero Stock Photos) */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredDoctors.map((doctor) => (
              <article
                key={doctor.id}
                className="flex flex-col rounded-2xl border border-teal-900/10 bg-white p-6 shadow-sm"
              >
                <PhotoSlot
                  tag="DOCTOR"
                  aspect="3:4"
                  label={doctor.slotLabel}
                  alt={doctor.altText}
                />
                <h3 className="mt-5 font-serif text-xl font-bold text-[#134E4A]">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#0F766E]">{doctor.role}</p>
                <p className="mt-1.5 text-xs font-semibold text-[#334155]">
                  {doctor.qualification}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {doctor.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Non-Clinical Patient Experience Notes (Medical Compliance Rule) */}
      <section className="border-y border-teal-900/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Clinic Service Feedback · Non-Clinical Experience Only [DEMO]
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
                Patient Feedback on Punctuality, Discretion &amp; Clarity [DEMO]
              </h2>
            </div>
            <p className="max-w-md rounded-xl bg-[#FAFAFA] p-4 text-xs leading-relaxed text-[#334155] border border-slate-200">
              <strong>Medical Ethics &amp; Omnibus Disclosure:</strong> In compliance with Irish medical advertising standards, we never publish testimonials about clinical outcomes or treatment results. The fictional [DEMO] entries below illustrate consented, non-clinical feedback (waiting times, reception communication, privacy) with initials avatars only.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PATIENT_EXPERIENCE_DEMO.map((item) => (
              <blockquote
                key={item.id}
                className="m-0 flex flex-col justify-between rounded-2xl bg-[#FAFAFA] p-6 border border-teal-900/10"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#134E4A] font-serif text-sm font-bold text-white"
                    >
                      {item.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#134E4A]">{item.author}</p>
                      <p className="text-xs text-[#334155]">{item.context}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#334155]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-slate-200 pt-3 text-xs font-semibold text-[#0F766E]">
                  Non-clinical service experience · Consented placeholder [DEMO]
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Practical Clinic FAQ + Direct Consultation Request Form */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
                Patient Questions · Dublin 2 Private Clinic
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#134E4A]">
                Practical Answers Before Your Visit
              </h2>
              <p className="mt-3 text-base text-[#334155]">
                Clear facts on what to bring, appointment lengths, VHI / Laya / Revenue Med 1 receipts, and how we safeguard special-category health data.
              </p>
              <div className="mt-6">
                <FaqAccordion />
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
