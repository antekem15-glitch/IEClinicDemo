import React from 'react';
import { Link } from '../lib/router.jsx';
import { ACCREDITATIONS, CLINIC, TEAM_MEMBERS } from '../data/clinicData.js';
import PhotoSlot from '../components/PhotoSlot.jsx';

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-teal-900/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          IMC-Registered Physicians &amp; Clinical Governance · Zero Stock Portraits [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#134E4A] sm:text-5xl">
          Our Doctors &amp; Clinical Team
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Patients deserve to know the exact qualifications and Medical Council registration of the clinician caring for them. All six profiles below are clearly marked fictional [DEMO] entries rendered with uniform 3:4 PhotoSlots, ready for verified staff portraits once written GDPR consent is on file.
        </p>
      </div>

      {/* Spatial Proximity Accreditations Strip */}
      <section aria-labelledby="clinic-acc-heading" className="mt-10">
        <h2 id="clinic-acc-heading" className="font-serif text-2xl font-bold text-[#134E4A]">
          Irish Medical Registrations &amp; Clinical Indemnity [DEMO]
        </h2>
        <dl className="mt-5 grid grid-cols-1 gap-4 rounded-2xl bg-[#CCFBF1]/45 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACCREDITATIONS.map((item) => (
            <div key={item.code} className="rounded-xl bg-white p-4">
              <dt className="text-xs font-bold text-[#0F766E] uppercase">{item.code}</dt>
              <dd className="mt-1 font-serif text-base font-bold text-[#134E4A]">{item.title}</dd>
              <dd className="mt-1 text-xs leading-relaxed text-[#334155]">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm font-medium text-[#334155] tabular-nums">
          Clinical Indemnity: {CLINIC.indemnityDemo} · Clinic Address: {CLINIC.registeredOffice}
        </p>
      </section>

      {/* 3-Column Uniform 3:4 Team Grid */}
      <section aria-labelledby="clinic-team-grid-heading" className="mt-16">
        <h2 id="clinic-team-grid-heading" className="font-serif text-3xl font-bold text-[#134E4A]">
          Physicians, Dermatology Nursing &amp; Governance Lead [DEMO]
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col rounded-2xl border border-teal-900/10 bg-white p-6 shadow-sm"
            >
              <PhotoSlot
                tag="DOCTOR"
                aspect="3:4"
                label={member.slotLabel}
                alt={member.altText}
              />
              <h3 className="mt-5 font-serif text-xl font-bold text-[#134E4A]">{member.name}</h3>
              <p className="mt-1 text-sm font-bold text-[#0F766E]">{member.role}</p>
              <p className="mt-1.5 text-xs font-semibold text-[#334155]">{member.qualification}</p>
              <p className="mt-1 text-xs font-bold text-[#134E4A] tabular-nums">
                {member.experience}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Clinic Environment Slots (Architecture/Interior only, Zero Stock Faces) */}
      <section className="mt-16 border-t border-teal-900/15 pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#134E4A]">
          Merrion Square Clinical Suites &amp; Diagnostics Room [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="SUITE"
            aspect="16:10"
            label="[CLINIC PHOTO: Private Georgian medical consulting room & dermoscopy desk, Merrion Square East]"
            alt="Private medical consulting suite photo placeholder at Merrion Square Dublin 2"
          />
          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: Sterile clinical treatment suite & CE-marked medical laser bay, Dublin 2]"
            alt="Sterile medical treatment and diagnostics suite photo placeholder in Dublin 2"
          />
        </div>
      </section>

      <section className="mt-16 rounded-2xl bg-[#134E4A] p-8 text-white sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Request an Appointment With a Named IMC Physician
            </h2>
            <p className="mt-2 text-base text-teal-100">
              Receive direct confirmation from our Merrion Square reception desk within 2 working hours [DEMO SLA].
            </p>
          </div>
          <Link
            href="/contact#booking-form"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#BE123C] px-6 text-sm font-bold text-white hover:bg-[#9F1239]"
          >
            Book Doctor Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
