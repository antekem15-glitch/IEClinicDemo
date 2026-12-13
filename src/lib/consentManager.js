const CONSENT_STORAGE_KEY = 'mm_ie_consent_v2';
const CONSENT_EVENT_NAME = 'mm:open-consent-preferences';

const DEFAULT_PREFERENCES = {
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: null,
};

function ensureDataLayer() {
  if (typeof window === 'undefined') {
    return null;
  }
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function gtagAdapter() {
  const dataLayer = ensureDataLayer();
  if (!dataLayer) {
    return;
  }
  dataLayer.push(arguments);
}

/**
 * Sets Google Consent Mode v2 default state to 'denied' prior to any optional script loading.
 * Compliant with Irish ePrivacy Regulations (S.I. No. 336/2011) and EU GDPR.
 */
export function initConsentModeDefault() {
  if (typeof window === 'undefined') {
    return;
  }
  if (window.__mmConsentInitialized) {
    return;
  }
  window.__mmConsentInitialized = true;

  gtagAdapter('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500,
  });

  const existing = getStoredConsent();
  if (existing) {
    applyConsentModeUpdate(existing);
  }
}

export function getStoredConsent() {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return null;
    }
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return null;
  }
}

export function applyConsentModeUpdate(preferences) {
  if (typeof window === 'undefined') {
    return;
  }
  const analyticsState = preferences.analytics ? 'granted' : 'denied';
  const marketingState = preferences.marketing ? 'granted' : 'denied';

  gtagAdapter('consent', 'update', {
    ad_storage: marketingState,
    ad_user_data: marketingState,
    ad_personalization: marketingState,
    analytics_storage: analyticsState,
    functionality_storage: 'granted',
    security_storage: 'granted',
  });
}

export function saveConsentPreferences({ analytics, marketing }) {
  const next = {
    ...DEFAULT_PREFERENCES,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private browsing errors cleanly
    }
    applyConsentModeUpdate(next);
    window.dispatchEvent(new CustomEvent('mm:consent-updated', { detail: next }));
  }

  return next;
}

export function openCookiePreferences() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME));
  }
}

export function subscribeToOpenPreferences(callback) {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener(CONSENT_EVENT_NAME, handler);
  return () => window.removeEventListener(CONSENT_EVENT_NAME, handler);
}

/**
 * Consent-gated CRO event emitter.
 * Standard schema: funnel_step_complete, form_validation_error, generate_lead (incl. offer_id).
 */
export function pushCroEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') {
    return false;
  }
  const consent = getStoredConsent();
  if (!consent || !consent.analytics) {
    return false;
  }

  const dataLayer = ensureDataLayer();
  if (!dataLayer) {
    return false;
  }

  dataLayer.push({
    event: eventName,
    jurisdiction: 'IE',
    timestamp: new Date().toISOString(),
    ...payload,
  });
  return true;
}
