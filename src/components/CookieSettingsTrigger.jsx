import React from 'react';
import { openCookiePreferences } from '../lib/consentManager.js';

export default function CookieSettingsTrigger() {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#134E4A] px-5 text-sm font-bold text-white hover:bg-[#0F3D3A]"
    >
      Open Cookie &amp; Consent Settings
    </button>
  );
}
