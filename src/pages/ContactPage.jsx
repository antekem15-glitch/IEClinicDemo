import React from 'react';
import { useRouter } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';
import BookingForm from '../components/BookingForm.jsx';
import TwoClickMapEmbed from '../components/TwoClickMapEmbed.jsx';
import PhotoSlot from '../components/PhotoSlot.jsx';

export default function ContactPage() {
  const { search } = useRouter();
  const params = new URLSearchParams(search);
  const initialService = params.get('service') || 'medical-dermatology';
  const initialStatus = params.get('status') || 'new-patient';
  const initialWindow = params.get('window') || 'morning';

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-teal-900/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Merrion Square Reception &amp; Direct Booking Desk · Dublin 2 [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#134E4A] sm:text-5xl">
          Book a Consultation or Contact Reception
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Request an appointment online or telephone our Dublin 2 reception team directly. For existing post-procedure patients with clinical questions, use our dedicated post-procedure line below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <BookingForm
            initialService={initialService}
            initialStatus={initialStatus}
            initialWindow={initialWindow}
          />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#134E4A]">
              Merrion Square East Clinic Details [DEMO]
            </h2>
            <dl className="mt-4 space-y-3.5 text-sm text-[#334155] tabular-nums">
              <div>
                <dt className="font-bold text-[#134E4A]">Clinic Address</dt>
                <dd>{CLINIC.registeredOffice}</dd>
              </div>
              <div>
                <dt className="font-bold text-[#134E4A]">Reception &amp; Appointments</dt>
                <dd>
                  <a
                    href={CLINIC.phoneReceptionHref}
                    className="font-bold text-[#0F766E] underline underline-offset-4"
                  >
                    {CLINIC.phoneReception}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#134E4A]">Post-Procedure Clinical Support</dt>
                <dd>
                  <a
                    href={CLINIC.phonePostOpHref}
                    className="font-bold text-[#BE123C] underline underline-offset-4"
                  >
                    {CLINIC.phonePostOp}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#134E4A]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${CLINIC.emailGeneral}`}
                    className="font-bold text-[#0F766E] underline underline-offset-4"
                  >
                    {CLINIC.emailGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#134E4A]">Consulting Hours</dt>
                <dd>{CLINIC.hours}</dd>
              </div>
            </dl>
          </div>

          <TwoClickMapEmbed />

          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: Georgian doorway & discreet entrance at 42 Merrion Square East, Dublin 2]"
            alt="Merrion Square East Georgian clinic entrance photo placeholder in Dublin 2"
          />
        </div>
      </div>
    </div>
  );
}
