import React, { useState } from 'react';
import { FAQS } from '../data/clinicData.js';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-teal-900/15 bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `clinic-faq-panel-${idx}`;
        const btnId = `clinic-faq-btn-${idx}`;
        return (
          <div key={item.question}>
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-bold text-[#134E4A] transition-colors hover:bg-[#CCFBF1]/25"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#CCFBF1] text-base font-bold text-[#134E4A]"
                >
                  {isOpen ? '-' : '+'}
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="bg-[#FAFAFA] px-6 py-4 text-base leading-relaxed text-[#334155]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
