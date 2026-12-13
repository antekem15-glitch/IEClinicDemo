import React, { useEffect, useState } from 'react';
import { Link } from '../lib/router.jsx';
import {
  getStoredConsent,
  initConsentModeDefault,
  saveConsentPreferences,
  subscribeToOpenPreferences,
} from '../lib/consentManager.js';

/**
 * Interaction-gated Cookie Consent UI for Republic of Ireland (S.I. No. 336/2011 & EU GDPR).
 * - Immediately initializes Consent Mode v2 default to 'denied'.
 * - Mounts Layer 1 only after first user interaction so LCP and Speed Index stay unaffected.
 * - Equally prominent "Reject All" and "Accept All" buttons on Layer 1.
 */
export default function CookieConsent() {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    initConsentModeDefault();

    const stored = getStoredConsent();
    if (stored) {
      setAnalyticsEnabled(stored.analytics);
      setMarketingEnabled(stored.marketing);
    }

    const unsubscribe = subscribeToOpenPreferences(() => {
      const latest = getStoredConsent();
      setAnalyticsEnabled(Boolean(latest?.analytics));
      setMarketingEnabled(Boolean(latest?.marketing));
      setPrefsOpen(true);
      setBannerVisible(false);
    });

    if (stored) {
      return unsubscribe;
    }

    const triggerInteraction = () => {
      setHasInteracted(true);
      if (!getStoredConsent()) {
        setBannerVisible(true);
      }
      cleanupListeners();
    };

    const events = ['pointerdown', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    const cleanupListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerInteraction));
    };

    events.forEach((evt) =>
      window.addEventListener(evt, triggerInteraction, { passive: true, once: true })
    );

    return () => {
      cleanupListeners();
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!prefsOpen) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPrefsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prefsOpen]);

  const handleRejectAll = () => {
    saveConsentPreferences({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleSaveCustom = () => {
    saveConsentPreferences({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  if (!prefsOpen && (!hasInteracted || !bannerVisible)) {
    return null;
  }

  return (
    <>
      {bannerVisible && !prefsOpen ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="clinic-cookie-banner-heading"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-4xl rounded-2xl border border-teal-900/20 bg-white p-5 shadow-xl"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="clinic-cookie-banner-heading"
                className="font-sans text-base font-bold text-[#134E4A]"
              >
                Cookie &amp; Privacy Preferences (Irish ePrivacy &amp; EU GDPR)
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Essential cookies keep appointment forms and security working. Optional analytics and campaign cookies stay blocked until you opt in. Withdraw or adjust anytime in Cookie Settings.{' '}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#0F766E] underline underline-offset-4 hover:text-[#134E4A]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] rounded-xl bg-[#134E4A] px-5 text-sm font-bold text-white hover:bg-[#0F3D3A]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] rounded-xl bg-[#0F766E] px-5 text-sm font-bold text-white hover:bg-[#134E4A]"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrefsOpen(true);
                  setBannerVisible(false);
                }}
                className="min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#134E4A] hover:bg-slate-50"
              >
                Preferences
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {prefsOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setPrefsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clinic-cookie-prefs-heading"
            className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2
                  id="clinic-cookie-prefs-heading"
                  className="font-serif text-xl font-bold text-[#134E4A]"
                >
                  Manage Cookie Preferences
                </h2>
                <p className="mt-1 text-xs text-[#334155]">
                  Irish ePrivacy Regulations (S.I. No. 336/2011) &amp; Google Consent Mode v2
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                aria-label="Close cookie preferences"
                className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-bold text-[#134E4A] hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-[#FAFAFA] p-4 border border-slate-200">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#134E4A]">
                    Strictly Necessary Cookies
                  </span>
                  <span className="rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-xs font-bold text-[#134E4A]">
                    Always Active
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                  Required for navigation, CSRF/same-origin protection, booking submissions, and storing your consent state.
                </p>
              </div>

              <label
                htmlFor="clinic-consent-analytics"
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#0F766E]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#134E4A]">
                    Analytics &amp; Usability Measurement
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#334155]">
                    Measures anonymous booking funnel completion and form validation errors. Off by default.
                  </span>
                </div>
                <input
                  id="clinic-consent-analytics"
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
                />
              </label>

              <label
                htmlFor="clinic-consent-marketing"
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#0F766E]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#134E4A]">
                    Marketing &amp; Campaign Attribution
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#334155]">
                    Controls ad storage signals under Google Consent Mode v2. Off by default.
                  </span>
                </div>
                <input
                  id="clinic-consent-marketing"
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] rounded-xl bg-[#134E4A] px-4 text-sm font-bold text-white hover:bg-[#0F3D3A]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-[#134E4A] hover:bg-slate-50"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white hover:bg-[#134E4A]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
