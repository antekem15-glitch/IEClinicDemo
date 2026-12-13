import React, { useState } from 'react';
import { CLINIC } from '../data/clinicData.js';

/**
 * 2-Click Privacy-Blocked Map Shield (Irish S.I. No. 336/2011 & EU GDPR).
 * Zero requests are sent to Google LLC until the visitor explicitly opts in.
 */
export default function TwoClickMapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-2xl border border-teal-900/15 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#FAFAFA] px-4 py-2.5 text-xs font-bold text-[#134E4A]">
          <span>Google Maps Embed Active (External Content)</span>
          <button
            type="button"
            onClick={() => setLoaded(false)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-[#134E4A] hover:bg-slate-100"
          >
            Unload Map
          </button>
        </div>
        <div className="aspect-[16/10] w-full">
          <iframe
            title="Merrion Square East Dublin 2 Clinic Demo Map"
            src="https://www.google.com/maps?q=Merrion+Square+East+Dublin+2+Ireland&output=embed"
            width="800"
            height="500"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0F766E]/45 bg-[#CCFBF1]/30 p-6 text-center">
      <span className="rounded-full bg-[#134E4A] px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
        2-Click Privacy Map Shield
      </span>
      <h3 className="mt-3 font-serif text-xl font-bold text-[#134E4A]">
        Merrion Square East Clinic, Dublin 2 [DEMO]
      </h3>
      <p className="mt-2 max-w-md text-sm text-[#334155]">
        {CLINIC.registeredOffice}. External map tiles from Google LLC remain blocked by default to protect your IP address under Irish ePrivacy rules (S.I. No. 336/2011).
      </p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#134E4A] px-5 text-sm font-bold text-white hover:bg-[#0F3D3A]"
      >
        Load Interactive Google Map
      </button>
    </div>
  );
}
