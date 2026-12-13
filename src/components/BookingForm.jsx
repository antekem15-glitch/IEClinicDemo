import React, { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { pushCroEvent } from '../lib/consentManager.js';
import ThankYouView from './ThankYouView.jsx';

const CONSULTATION_OPTIONS = [
  { value: 'medical-dermatology', label: 'Medical Dermatology & Mole Mapping (VAT-Exempt)', offerId: 'ie_clinic_medical_derm' },
  { value: 'aesthetic-consultation', label: 'Doctor-Led Aesthetic Medicine Consultation (23% VAT)', offerId: 'ie_clinic_aesthetic_consult' },
  { value: 'private-physician', label: 'Private Physician & Executive Health Screen (VAT-Exempt)', offerId: 'ie_clinic_private_gp' },
  { value: 'laser-skin-health', label: 'Vascular Laser & Skin Diagnostics Patch Test', offerId: 'ie_clinic_laser_skin' },
  { value: 'follow-up-review', label: 'Follow-Up Clinical Review (Existing Patient)', offerId: 'ie_clinic_follow_up' },
];

export default function BookingForm({
  initialService = 'medical-dermatology',
  initialStatus = 'new-patient',
  initialWindow = 'morning',
}) {
  const idempotencyKeyRef = useRef(
    `mm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    consultationType: initialService,
    patientStatus: initialStatus,
    preferredWindow: initialWindow,
    generalNotes: '',
    gdprConsent: false,
    reminderOptIn: false,
    marketingOptIn: false,
    website_url: '', // Honeypot field
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    const validService = CONSULTATION_OPTIONS.some((o) => o.value === initialService)
      ? initialService
      : 'medical-dermatology';
    setFormData((prev) => ({
      ...prev,
      consultationType: validService,
      patientStatus: initialStatus || prev.patientStatus,
      preferredWindow: initialWindow || prev.preferredWindow,
    }));
  }, [initialService, initialStatus, initialWindow]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateClient = () => {
    const nextErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid Irish mobile or landline number.';
    }
    if (!formData.gdprConsent) {
      nextErrors.gdprConsent =
        'Please confirm our Privacy Policy notice so we can arrange your consultation under EU GDPR.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSubmitError('Please review the highlighted required fields below before submitting.');
      const fieldIdMap = {
        fullName: 'clinic-lead-name',
        phone: 'clinic-lead-phone',
        email: 'clinic-lead-email',
        gdprConsent: 'clinic-lead-gdpr',
      };
      const firstKey = Object.keys(clientErrors)[0];
      const firstEl = firstKey ? document.getElementById(fieldIdMap[firstKey]) : null;
      if (firstEl) {
        firstEl.focus();
      }
      pushCroEvent('form_validation_error', {
        form_id: 'ie_clinic_booking_main',
        invalid_fields: Object.keys(clientErrors).join(','),
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKeyRef.current,
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            'Could not submit your booking request automatically. Please phone Merrion Square reception on +353 1 555 0162.'
        );
        pushCroEvent('form_validation_error', {
          form_id: 'ie_clinic_booking_main',
          status: response.status,
        });
        return;
      }

      const selectedOption =
        CONSULTATION_OPTIONS.find((opt) => opt.value === formData.consultationType) ||
        CONSULTATION_OPTIONS[0];

      pushCroEvent('generate_lead', {
        offer_id: selectedOption.offerId,
        routing_queue: payload.routingQueue,
        patient_status: formData.patientStatus,
      });

      setSubmissionResult(payload);
    } catch {
      setSubmitError(
        'Network issue while submitting your request. Please retry or call reception on +353 1 555 0162.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    idempotencyKeyRef.current = `mm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSubmissionResult(null);
    setErrors({});
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      generalNotes: '',
      gdprConsent: false,
      reminderOptIn: false,
      marketingOptIn: false,
      website_url: '',
    }));
  };

  if (submissionResult) {
    return <ThankYouView submission={submissionResult} onReset={handleReset} />;
  }

  return (
    <div
      id="booking-form"
      className="rounded-2xl border border-teal-900/15 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Confidential Merrion Square Reception Desk · Dublin 2
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#134E4A] sm:text-3xl">
          Request a Doctor-Led Consultation
        </h2>
        <p className="mt-2 text-base text-[#334155]">
          Only essential scheduling fields are requested online. Our reception team confirms your named IMC-registered doctor and exact fee before any visit is finalised.
        </p>
      </div>

      {/* Prominent Medical Privacy Notice Directly on Form (Archetype A Requirement) */}
      <div className="mt-5 rounded-xl bg-[#CCFBF1]/45 p-4 text-sm text-[#134E4A]">
        <p className="font-bold">Medical Privacy &amp; Data Minimisation Notice (EU GDPR Art. 9 &amp; Irish DPA 2018)</p>
        <p className="mt-1 text-xs leading-relaxed text-[#134E4A]">
          Please do not enter detailed medical diagnoses, PPS numbers, or sensitive clinical images in this initial web form. Full confidential medical intake is completed securely after your appointment is confirmed. Read our{' '}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            Privacy &amp; Health Data Policy
          </Link>
          .
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-[#BE123C]/40 bg-rose-50 p-4 text-sm font-bold text-[#9F1239]"
        >
          {submitError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot anti-bot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="clinic-website-url">Leave this field blank</label>
          <input
            id="clinic-website-url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_url}
            onChange={(e) => updateField('website_url', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="clinic-lead-name" className="block text-sm font-bold text-[#134E4A]">
              Full Name <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="clinic-lead-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'clinic-err-name' : undefined}
              placeholder="e.g. Maeve O'Connor"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
            />
            {errors.fullName ? (
              <p id="clinic-err-name" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="clinic-lead-phone" className="block text-sm font-bold text-[#134E4A]">
              Irish Telephone Number <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="clinic-lead-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'clinic-err-phone' : undefined}
              placeholder="e.g. 087 555 0148"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A] tabular-nums"
            />
            {errors.phone ? (
              <p id="clinic-err-phone" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="clinic-lead-email" className="block text-sm font-bold text-[#134E4A]">
              Email Address <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="clinic-lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'clinic-err-email' : undefined}
              placeholder="e.g. patient@example-demo.ie"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
            />
            {errors.email ? (
              <p id="clinic-err-email" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="clinic-lead-service" className="block text-sm font-bold text-[#134E4A]">
              Consultation Type <span className="text-[#BE123C]">*</span>
            </label>
            <select
              id="clinic-lead-service"
              name="consultationType"
              value={formData.consultationType}
              onChange={(e) => updateField('consultationType', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              {CONSULTATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="clinic-lead-status" className="block text-sm font-bold text-[#134E4A]">
              Patient Status
            </label>
            <select
              id="clinic-lead-status"
              name="patientStatus"
              value={formData.patientStatus}
              onChange={(e) => updateField('patientStatus', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="new-patient">New Patient</option>
              <option value="returning-patient">Returning Patient</option>
            </select>
          </div>

          <div>
            <label htmlFor="clinic-lead-window" className="block text-sm font-bold text-[#134E4A]">
              Preferred Appointment Window
            </label>
            <select
              id="clinic-lead-window"
              name="preferredWindow"
              value={formData.preferredWindow}
              onChange={(e) => updateField('preferredWindow', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="morning">Weekday Morning (08:30 to 12:30)</option>
              <option value="afternoon">Weekday Afternoon (13:00 to 18:30)</option>
              <option value="saturday">Saturday Morning (09:00 to 14:00)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="clinic-lead-notes" className="block text-sm font-bold text-[#134E4A]">
            Scheduling Preferences (Optional, Non-Clinical)
          </label>
          <textarea
            id="clinic-lead-notes"
            name="generalNotes"
            rows={3}
            value={formData.generalNotes}
            onChange={(e) => updateField('generalNotes', e.target.value)}
            placeholder="Share preferred days, clinician preference, or callback times. Please keep detailed clinical notes for your doctor."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#0F172A]"
          />
        </div>

        {/* Unchecked EU GDPR & Irish ePrivacy Consent Checkboxes */}
        <div className="space-y-3.5 border-t border-slate-200 pt-5">
          <label htmlFor="clinic-lead-gdpr" className="flex items-start gap-3">
            <input
              id="clinic-lead-gdpr"
              name="gdprConsent"
              type="checkbox"
              checked={formData.gdprConsent}
              onChange={(e) => updateField('gdprConsent', e.target.checked)}
              aria-invalid={Boolean(errors.gdprConsent)}
              aria-describedby={errors.gdprConsent ? 'clinic-err-gdpr' : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#0F172A]">
              <strong>Required:</strong> I acknowledge that Merrion Medical &amp; Aesthetic Clinic Ltd [DEMO] will process my contact and scheduling details to arrange this consultation in accordance with the{' '}
              <Link href="/privacy" className="font-bold text-[#0F766E] underline underline-offset-2">
                Privacy &amp; Health Data Policy
              </Link>{' '}
              (EU GDPR &amp; Irish Data Protection Act 2018). I may withdraw consent or request erasure at any time (Art. 7(3) &amp; Art. 17).
            </span>
          </label>
          {errors.gdprConsent ? (
            <p id="clinic-err-gdpr" role="alert" className="text-xs font-bold text-[#9F1239]">
              {errors.gdprConsent}
            </p>
          ) : null}

          <label htmlFor="clinic-lead-reminders" className="flex items-start gap-3">
            <input
              id="clinic-lead-reminders"
              name="reminderOptIn"
              type="checkbox"
              checked={formData.reminderOptIn}
              onChange={(e) => updateField('reminderOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Send me discreet SMS or email appointment reminders and the digital pre-visit preparation checklist (you can opt out anytime).
            </span>
          </label>

          <label htmlFor="clinic-lead-marketing" className="flex items-start gap-3">
            <input
              id="clinic-lead-marketing"
              name="marketingOptIn"
              type="checkbox"
              checked={formData.marketingOptIn}
              onChange={(e) => updateField('marketingOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Email me seasonal skin-health updates and clinic opening notices. Unsubscribe with one click anytime (Irish S.I. No. 336/2011).
            </span>
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#BE123C] px-6 text-base font-bold text-white transition-colors hover:bg-[#9F1239] disabled:bg-slate-400"
          >
            {submitting ? 'Sending to Merrion Square Desk...' : 'Submit Consultation Request'}
          </button>
          <p className="mt-2.5 text-xs font-medium text-[#334155]">
            No payment taken online · Reception confirms availability within 2 working hours [DEMO SLA] · Confidential Dublin 2 clinic.
          </p>
        </div>
      </form>
    </div>
  );
}
