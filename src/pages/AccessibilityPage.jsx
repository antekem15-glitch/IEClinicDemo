import React from 'react';
import { CLINIC } from '../data/clinicData.js';

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          WCAG 2.2 Level AA · EN 301 549 v3.2.1 · Ireland S.I. No. 636/2023
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#134E4A] sm:text-4xl">
          Accessibility Statement
        </h1>

        <div className="mt-6 space-y-6 text-base leading-relaxed text-[#334155]">
          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              1. Conformance Status
            </h2>
            <p className="mt-2">
              {CLINIC.name} is designed to conform to <strong>WCAG 2.2 Level AA</strong> and European standard <strong>EN 301 549 v3.2.1</strong>, aligned with Ireland’s European Accessibility Act Regulations (<strong>S.I. No. 636/2023</strong>).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              2. Implemented WCAG 2.2 AA Controls
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong>Colour Contrast (&gt;= 4.5:1):</strong> All text, buttons, tables, and interactive panels meet or exceed 4.5:1 contrast.
              </li>
              <li>
                <strong>Focus Not Obscured (SC 2.4.11):</strong> High-contrast 3px keyboard focus outlines paired with <code>scroll-margin-top</code> offsets keep focused links and form controls clear of the sticky navigation bar.
              </li>
              <li>
                <strong>No Dragging-Only Interactions (SC 2.5.7):</strong> Every selector, specialty tab, accordion, and form control is fully operable via single clicks and keyboard navigation.
              </li>
              <li>
                <strong>Consistent Help (SC 3.2.6) &amp; Keyboard Modals:</strong> Reception telephone and email links appear consistently in the header, footer, and contact page; mobile navigation and cookie dialogs use <code>role=&quot;dialog&quot;</code> and close via Escape or backdrop click.
              </li>
              <li>
                <strong>Reduced Motion &amp; Screen Reader Hygiene:</strong> Transitions respect <code>prefers-reduced-motion: reduce</code>, decorative icons carry <code>aria-hidden=&quot;true&quot;</code>, and clinician PhotoSlots avoid repeating visible names.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              3. Feedback &amp; Alternative Formats
            </h2>
            <p className="mt-2">
              If you experience any accessibility barrier or require consultation fees or preparation checklists in large print or plain-text email format, contact our Merrion Square desk:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 tabular-nums">
              <li>
                Email:{' '}
                <a href={`mailto:${CLINIC.emailAccessibility}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailAccessibility}
                </a>
              </li>
              <li>
                Telephone:{' '}
                <a href={CLINIC.phoneReceptionHref} className="font-bold text-[#0F766E] underline">
                  {CLINIC.phoneReception}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#134E4A]">
              4. Irish Enforcement &amp; Market Surveillance
            </h2>
            <p className="mt-2">
              If you are not satisfied with our response to an accessibility request in Ireland, you may contact the relevant market surveillance authority under S.I. No. 636/2023, including the <strong>Competition and Consumer Protection Commission (CCPC)</strong> for consumer services, or consult guidance from the <strong>National Disability Authority (NDA)</strong> Centre for Excellence in Universal Design.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
