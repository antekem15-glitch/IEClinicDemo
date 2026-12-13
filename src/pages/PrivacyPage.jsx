import React from 'react';
import { CLINIC } from '../data/clinicData.js';
import CookieSettingsTrigger from '../components/CookieSettingsTrigger.jsx';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          EU GDPR (Art. 6 &amp; Art. 9) · Irish Data Protection Act 2018 · S.I. No. 336/2011
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
          Privacy Policy &amp; Health Data Notice
        </h1>
        <p className="mt-2 text-xs font-semibold text-[#334155]">
          Last reviewed: December 2026 · Republic of Ireland Private Medical Clinic Demo Notice
        </p>

        <div className="mt-8 space-y-7 text-base leading-relaxed text-[#334155]">
          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              1. Data Controller &amp; Privacy Contact
            </h2>
            <p className="mt-2">
              The data controller responsible for personal and health-related scheduling data collected via this website is <strong>{CLINIC.name}</strong> ({CLINIC.croNumber}), {CLINIC.registeredOffice}. Data protection enquiries and rights requests may be directed to{' '}
              <a href={`mailto:${CLINIC.emailPrivacy}`} className="font-bold text-[#0F766E] underline">
                {CLINIC.emailPrivacy}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              2. Purposes &amp; Lawful Bases (Art. 6 &amp; Art. 9 EU GDPR)
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong>Consultation Requests &amp; Clinical Scheduling:</strong> Processed under Art. 6(1)(b) (steps prior to entering a healthcare service contract) and, where clinical context is shared during care, Art. 9(2)(h) EU GDPR and Section 52 of the Irish Data Protection Act 2018 (provision of health care by regulated professionals bound by professional secrecy).
              </li>
              <li>
                <strong>Appointment Reminders &amp; Pre-Visit Checklists:</strong> Sent only when you actively tick the separate optional reminder checkbox (Art. 6(1)(a) GDPR). You may opt out at any time.
              </li>
              <li>
                <strong>Optional Clinic Updates (Irish S.I. No. 336/2011):</strong> Sent strictly upon separate, unchecked prior opt-in with a one-click unsubscribe link in every message (Art. 21(2) GDPR).
              </li>
              <li>
                <strong>Website Security &amp; Cookies:</strong> Same-origin checks, honeypot filtering, and rate limiting operate under Art. 6(1)(f). Non-essential analytics and marketing cookies remain blocked by default under Google Consent Mode v2 and S.I. No. 336/2011 until explicit opt-in.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              3. Data Processors (Art. 28), Transfers &amp; NIS2 Healthcare Governance
            </h2>
            <p className="mt-2">
              In production, consultation requests are written to an EU-hosted encrypted database or durable queue (such as Supabase Postgres with strict Row Level Security or Upstash Redis) and transmitted via a transactional mail provider under signed Art. 28 GDPR Data Processing Agreements. Any transfer outside the EEA relies strictly on an EU Adequacy Decision (including the EU-US Data Privacy Framework) or European Commission Standard Contractual Clauses (SCCs).
            </p>
            <p className="mt-2">
              <strong>Operational Security (NIS2 Directive (EU) 2022/2555 Awareness):</strong> Where a healthcare entity falls within Irish NIS2 sector/size thresholds, all connected booking, EHR, CRM, and messaging processors must integrate into the clinic’s clinical cyber-risk and incident-reporting governance.
            </p>
            <p className="mt-2">
              Embedded maps on our Contact page use a 2-click privacy shield and transmit zero data to Google LLC until you click &ldquo;Load Interactive Google Map&rdquo;.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              4. Retention Periods &amp; Erasure Workflow (Art. 17)
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>Unbooked scheduling enquiries: deleted or anonymised after 12 months.</li>
              <li>Confirmed adult clinical medical records: retained in accordance with HSE / Irish Medical Council medico-legal retention schedules (typically 8 years after last clinical interaction, or longer where required by law).</li>
              <li>
                <strong>Erasure &amp; Access Requests:</strong> Email{' '}
                <a href={`mailto:${CLINIC.emailPrivacy}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailPrivacy}
                </a>{' '}
                with your reference ID or email address. Verified Art. 15/17 requests are fulfilled within 30 days subject to statutory medical-record retention duties.
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-[#CCFBF1]/35 p-6 border border-teal-900/15">
            <h2 className="font-serif text-xl font-bold text-[#134E4A]">
              5. Clinician Portraits &amp; Quarterly Team-Page Audit Governance
            </h2>
            <p className="mt-2 text-sm text-[#134E4A]">
              Identifiable clinician and staff portraits constitute personal data under Art. 6 EU GDPR. Written consent must be obtained from every identifiable person before replacing any PhotoSlot placeholder on this site.
            </p>
            <p className="mt-2 text-sm text-[#134E4A]">
              <strong>Quarterly /team Audit Commitment:</strong> Clinic management audits the <code>/team</code> directory every calendar quarter against the active payroll and IMC clinician roster. When a doctor or staff member departs or withdraws portrait consent, their photograph, biography, and alt-text metadata are removed atomically in one single action.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              6. Your Rights &amp; Irish Supervisory Authority (DPC)
            </h2>
            <p className="mt-2">
              Under EU GDPR and the Irish Data Protection Act 2018, you have the right to access, rectify, erase, restrict, or port your data, object to processing, and withdraw consent at any time without affecting prior lawful processing (Art. 7(3)).
            </p>
            <p className="mt-2">
              You also have the right to lodge a complaint with Ireland’s supervisory authority: <strong>Data Protection Commission (DPC)</strong>, 21 Fitzwilliam Square South, Dublin 2, D02 RD28, Ireland (www.dataprotection.ie).
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6">
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              7. Manage or Withdraw Cookie Consent
            </h2>
            <p className="mt-2 mb-4">
              Review or change your optional analytics and marketing cookie settings at any time:
            </p>
            <CookieSettingsTrigger />
          </section>
        </div>
      </div>
    </div>
  );
}
