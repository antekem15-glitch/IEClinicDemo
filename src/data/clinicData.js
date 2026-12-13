export const CLINIC = {
  name: 'Merrion Medical & Aesthetic Clinic Ltd [DEMO]',
  shortName: 'Merrion Square Clinic [DEMO]',
  tagline: 'Doctor-Led Aesthetic Medicine, Medical Dermatology & Private Physicians in Dublin 2',
  jurisdiction: 'Republic of Ireland',
  croNumber: 'CRO 000000 [DEMO]',
  vatNumber: 'IE0000000M (Cosmetic Aesthetics 23% VAT · Medical Care VAT-Exempt) [DEMO]',
  medicalCouncilNote: 'All physicians hold active Medical Council of Ireland (IMC) registration [DEMO]',
  registeredOffice: '42 Merrion Square East, Dublin 2, D02 X000, Republic of Ireland [DEMO]',
  phoneReception: '+353 1 555 0162',
  phoneReceptionHref: 'tel:+35315550162',
  phonePostOp: '+353 1 555 0168',
  phonePostOpHref: 'tel:+35315550168',
  emailGeneral: 'reception@merrionmedical-demo.ie',
  emailPrivacy: 'privacy@merrionmedical-demo.ie',
  emailAccessibility: 'accessibility@merrionmedical-demo.ie',
  hours: 'Mon to Fri 08:30 to 18:30 · Sat 09:00 to 14:00 (By Appointment)',
  callbackSla: 'Direct reception confirmation within 2 working hours [DEMO SLA]',
  indemnityDemo: 'Medisec / MPS Clinical Indemnity Cover EUR 10M [DEMO]',
  appointmentLengthDemo: '30 to 45 minute unhurried doctor consultations [DEMO]',
};

export const ACCREDITATIONS = [
  {
    code: 'IMC REGISTERED [DEMO]',
    title: 'Medical Council of Ireland',
    detail: 'Every consultation and prescription-only aesthetic assessment is conducted directly by an IMC-registered doctor [DEMO].',
  },
  {
    code: 'ICGP & RCPI [DEMO]',
    title: 'Postgraduate Irish Colleges',
    detail: 'Physicians holding MICGP, MRCPI, and postgraduate diplomas in clinical dermatology and aesthetic medicine [DEMO].',
  },
  {
    code: 'HPRA & CE [DEMO]',
    title: 'Authorised Products & Devices',
    detail: 'Strict reliance on HPRA-authorised medicines and CE-marked medical-grade dermatology devices with full batch traceability [DEMO].',
  },
  {
    code: 'ART. 9 GDPR [DEMO]',
    title: 'Irish Health Data Governance',
    detail: 'Encrypted clinical records managed under EU GDPR Art. 9, Irish Data Protection Act 2018, and DPC guidance [DEMO].',
  },
];

export const TREATMENTS = [
  {
    id: 'medical-dermatology',
    category: 'Medical Care · VAT-Exempt',
    title: 'Consultant Medical Dermatology & Mole Mapping',
    duration: '30 to 40 mins',
    feeSummaryDemo: 'From EUR 195 (Medical Care, VAT-Exempt) [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 35-minute consultant skin consultation including digital dermoscopy of up to 3 lesions, written treatment plan, and GP summary letter.',
    summary:
      'Unhurried clinical diagnosis and management of rosacea, adult acne, pigmentation disorders, eczema, and targeted digital dermoscopy without public-list delays.',
    clinicalScope: [
      'Full-body or focal digital dermoscopy mole assessment with photographic baseline',
      'Evidence-based prescription protocols for rosacea, melasma, and persistent acne',
      'Written clinical summary suitable for Irish private health insurer outpatient claims (VHI, Laya, Irish Life Health) and Revenue Med 1 relief',
    ],
    vatTreatment: 'VAT-exempt medical care (Irish Revenue healthcare exemption)',
    offerId: 'ie_clinic_medical_derm',
  },
  {
    id: 'aesthetic-consultation',
    category: 'Doctor-Led Aesthetics · 23% VAT',
    title: 'Doctor-Led Aesthetic Medicine & Facial Assessment',
    duration: '45 mins',
    feeSummaryDemo: 'Consultation EUR 120 incl. 23% VAT [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 45-minute facial anatomy assessment, medical history screening, cooling-off treatment proposal, and digital skin analysis. Prescription-only medicines are assessed strictly in person and never offered as promotional bundles.',
    summary:
      'Conservative, anatomy-first medical aesthetics focused on skin quality, structural restoration, and subtle balance, performed solely by IMC-registered physicians.',
    clinicalScope: [
      'Mandatory in-person medical suitability and contraindication review prior to any procedure',
      'Regenerative skin boosters, medical-grade chemical peels, and collagen biostimulation options',
      'Clear cooling-off period with zero same-day pressure and direct post-procedure doctor contact line',
    ],
    vatTreatment: '23% standard Irish VAT applies to purely cosmetic non-therapeutic procedures',
    offerId: 'ie_clinic_aesthetic_consult',
  },
  {
    id: 'private-physician',
    category: 'Private Medicine · VAT-Exempt',
    title: 'Private Physician & Executive Preventive Health Screen',
    duration: '45 to 60 mins',
    feeSummaryDemo: 'From EUR 165 (Medical Care, VAT-Exempt) [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 45-minute private physician consultation with fasting venous blood panel coordination, cardiovascular risk review, and written follow-up report.',
    summary:
      'Direct private-practice access for patients seeking extended appointment time, comprehensive blood biomarker screening, perimenopause/hormone health reviews, and coordinated specialist referrals.',
    clinicalScope: [
      'Comprehensive cardiometabolic, thyroid, iron, vitamin D, and hormone panels',
      'Dedicated 45-minute review with direct access to your named physician',
      'Same-week written clinical report and private specialist referral letters across Dublin hospitals',
    ],
    vatTreatment: 'VAT-exempt medical care (eligible for Revenue Med 1 20% income tax relief where applicable)',
    offerId: 'ie_clinic_private_gp',
  },
  {
    id: 'laser-skin-health',
    category: 'Clinical Devices · Mixed VAT',
    title: 'Vascular Laser, Pigmentation & Medical Skin Diagnostics',
    duration: '30 to 45 mins',
    feeSummaryDemo: 'Patch test & skin scan EUR 95 incl. 23% VAT [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: Multi-spectral skin imaging, Fitzpatrick phototype check, and mandatory test patch prior to vascular or pigment laser sessions.',
    summary:
      'Physician-supervised medical-grade laser and light protocols for facial thread veins, post-inflammatory erythema, sun damage, and scar remodelling.',
    clinicalScope: [
      'Mandatory doctor assessment and safety test patch before any full-area laser session',
      'Calibrated medical-grade devices operated under strict clinical governance protocols',
      'Written sun-protection and skin-barrier aftercare guide included with every course',
    ],
    vatTreatment: '23% VAT on cosmetic sessions; VAT-exempt only when clinically indicated as medical treatment',
    offerId: 'ie_clinic_laser_skin',
  },
];

export const FEE_ROWS = [
  {
    service: 'Initial Private Physician Consultation (30 mins) [DEMO]',
    category: 'Private Medicine',
    feeDemo: 'EUR 165',
    vatNote: 'VAT-Exempt (Medical Care)',
    taxOrInsurer: 'Eligible for outpatient insurer receipt & Revenue Med 1',
  },
  {
    service: 'Consultant Medical Dermatology & Dermoscopy (35 mins) [DEMO]',
    category: 'Medical Dermatology',
    feeDemo: 'EUR 195',
    vatNote: 'VAT-Exempt (Medical Care)',
    taxOrInsurer: 'Receipt includes IMC number for VHI / Laya / Irish Life claims',
  },
  {
    service: 'Executive Preventive Health & Blood Review (60 mins) [DEMO]',
    category: 'Preventive Medicine',
    feeDemo: 'EUR 340',
    vatNote: 'VAT-Exempt (Medical Care)',
    taxOrInsurer: 'Includes full written biomarker report & follow-up call',
  },
  {
    service: 'Doctor Aesthetic Anatomy Consultation (45 mins) [DEMO]',
    category: 'Aesthetic Medicine',
    feeDemo: 'EUR 120',
    vatNote: 'Incl. 23% Irish VAT',
    taxOrInsurer: 'Purely cosmetic consultations are not eligible for Med 1 relief',
  },
  {
    service: 'Medical Skin Diagnostics & Laser Patch Test (30 mins) [DEMO]',
    category: 'Clinical Devices',
    feeDemo: 'EUR 95',
    vatNote: 'Incl. 23% Irish VAT',
    taxOrInsurer: 'Required clinical safety step prior to laser treatment',
  },
  {
    service: 'Follow-Up Clinical Review (20 mins) [DEMO]',
    category: 'Continuity of Care',
    feeDemo: 'EUR 110',
    vatNote: 'VAT-Exempt (Medical) / 23% (Cosmetic)',
    taxOrInsurer: 'Scheduled with your original named clinician',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'dr-siobhan-byrne',
    name: 'Dr Siobhan Byrne [DEMO]',
    role: 'Medical Director & Consultant Aesthetic Physician',
    qualification: 'MB BCh BAO (UCD) · MICGP · MSc Aesthetic Medicine · IMC Reg. 000001 [DEMO]',
    experience: '15 years hospital medicine & Dublin private practice [DEMO]',
    bio: 'Leads clinical governance, conservative facial anatomy consultations, and medical skin-health protocols with a focus on patient safety and long-term tissue integrity [DEMO].',
    slotLabel: '[PHOTO: Dr Siobhan Byrne, Medical Director: verified clinician portrait pending written GDPR consent]',
    altText: 'Medical Director and Consultant Aesthetic Physician, MB BCh BAO and MICGP qualified',
  },
  {
    id: 'dr-ronan-gallagher',
    name: 'Dr Ronan Gallagher [DEMO]',
    role: 'Medical Dermatology & Dermoscopy Lead',
    qualification: 'MB BCh BAO (TCD) · MRCPI · Dip Clinical Dermatology · IMC Reg. 000002 [DEMO]',
    experience: '13 years clinical dermatology & skin lesion diagnostics [DEMO]',
    bio: 'Specialises in digital dermoscopy mole assessment, rosacea, inflammatory skin disease, and evidence-based prescription skincare for adult patients [DEMO].',
    slotLabel: '[PHOTO: Dr Ronan Gallagher, Medical Dermatology Lead: verified clinician portrait pending written GDPR consent]',
    altText: 'Medical Dermatology and Dermoscopy Lead, MRCPI and Diploma in Clinical Dermatology',
  },
  {
    id: 'dr-niamh-kavanagh',
    name: 'Dr Niamh Kavanagh [DEMO]',
    role: 'Private General & Women’s Preventive Medicine Physician',
    qualification: 'MB BCh BAO (UCC) · MICGP · BMS Menopause Care Cert · IMC Reg. 000003 [DEMO]',
    experience: '11 years private general practice & preventive screening [DEMO]',
    bio: 'Provides unhurried 45-minute private consultations covering executive health screening, thyroid and iron diagnostics, and evidence-based perimenopause care [DEMO].',
    slotLabel: '[PHOTO: Dr Niamh Kavanagh, Private Physician: verified clinician portrait pending written GDPR consent]',
    altText: 'Private General and Womens Preventive Medicine Physician, MICGP registered',
  },
  {
    id: 'dr-cormac-osullivan',
    name: 'Dr Cormac O’Sullivan [DEMO]',
    role: 'Regenerative Aesthetics & Laser Safety Physician',
    qualification: 'MB BCh BAO (RCSI) · MRCSI · Laser Protection Supervisor · IMC Reg. 000004 [DEMO]',
    experience: '10 years surgical anatomy & medical laser governance [DEMO]',
    bio: 'Oversees vascular and pigment laser protocols, scar remodelling assessments, and surgical-grade anatomical safety audits across the clinic [DEMO].',
    slotLabel: '[PHOTO: Dr Cormac O’Sullivan, Laser Safety Physician: verified clinician portrait pending written GDPR consent]',
    altText: 'Regenerative Aesthetics and Laser Safety Physician, RCSI graduate and MRCSI',
  },
  {
    id: 'claire-healy-rgn',
    name: 'Claire Healy [DEMO]',
    role: 'Senior Dermatology & Aesthetic Clinical Nurse',
    qualification: 'BSc General Nursing (UCD) · NMBI Registered · Laser Core of Knowledge [DEMO]',
    experience: '9 years clinical nursing & dermatology aftercare [DEMO]',
    bio: 'Coordinates digital pre-appointment medical intake, skin imaging diagnostics, post-procedure follow-up calls, and sterile clinical room standards [DEMO].',
    slotLabel: '[PHOTO: Claire Healy, Senior Clinical Nurse: verified staff portrait pending written GDPR consent]',
    altText: 'Senior Dermatology and Aesthetic Clinical Nurse, NMBI registered',
  },
  {
    id: 'aoife-brennan-mgr',
    name: 'Aoife Brennan [DEMO]',
    role: 'Practice Manager & Data Protection Lead',
    qualification: 'MSc Healthcare Management · Irish GDPR & Patient Records Governance [DEMO]',
    experience: '12 years private clinic operations in Dublin 2 [DEMO]',
    bio: 'Manages confidential scheduling, private insurer and Med 1 receipts, and strict Art. 9 GDPR patient data security across reception and digital systems [DEMO].',
    slotLabel: '[PHOTO: Aoife Brennan, Practice Manager: verified staff portrait pending written GDPR consent]',
    altText: 'Practice Manager and Data Protection Lead, MSc Healthcare Management',
  },
];

/**
 * STRICT MEDICAL RULE:
 * Zero patient testimonials citing clinical outcomes or treatment results.
 * Only non-clinical clinic experience statements (punctuality, explanation clarity, privacy)
 * marked [DEMO] with initials avatars and explicit Omnibus/consent disclosure.
 */
export const PATIENT_EXPERIENCE_DEMO = [
  {
    id: 'exp-1',
    initials: 'EM',
    author: 'Eleanor M. [DEMO]',
    context: 'Appointment Punctuality & Privacy · Dublin 4',
    quote:
      'Reception confirmed my appointment time within an hour, the Merrion Square waiting room felt calm and discreet, and I was seen on schedule without feeling rushed. [DEMO SAMPLE FEEDBACK]',
  },
  {
    id: 'exp-2',
    initials: 'PM',
    author: 'Patrick M. [DEMO]',
    context: 'Communication & Clear Fee Breakdown · Dublin 6',
    quote:
      'Every fee and VAT rule was explained clearly in writing before I booked, and my clinician took the time to answer every question in plain English. [DEMO SAMPLE FEEDBACK]',
  },
  {
    id: 'exp-3',
    initials: 'SR',
    author: 'Sinead R. [DEMO]',
    context: 'Pre-Visit Intake & Follow-Up Desk · County Wicklow',
    quote:
      'Completing the pre-appointment checklist online saved paperwork at reception, and the printed Med 1 receipt with the IMC number arrived by email the same afternoon. [DEMO SAMPLE FEEDBACK]',
  },
];

export const FAQS = [
  {
    question: 'What should I bring to my first appointment at Merrion Square?',
    answer:
      'Please bring photo ID, a current list of any regular medications or supplements (including topical prescription creams), and any relevant GP referral letters or recent blood test results. If attending for a dermatology or facial skin assessment, arriving with clean skin free of heavy makeup helps our doctors examine your skin accurately.',
  },
  {
    question: 'How long does an initial consultation take?',
    answer:
      'Private physician and consultant dermatology consultations last 30 to 45 minutes; executive preventive health reviews run up to 60 minutes. We intentionally schedule longer slots so medical history, diagnostics, and written aftercare plans are never rushed.',
  },
  {
    question: 'Do you perform prescription aesthetic treatments on the same day without a doctor consultation?',
    answer:
      'No. In line with Irish Medical Council ethical standards and HPRA regulations, every prescription-only aesthetic treatment requires an in-person clinical assessment by an IMC-registered doctor first, including full medical history review and a cooling-off period where appropriate.',
  },
  {
    question: 'Can I claim private health insurance (VHI, Laya, Irish Life Health) or Revenue Med 1 tax relief?',
    answer:
      'For qualifying medical consultations (medical dermatology and private physician visits), we issue an itemised VAT-exempt receipt showing your doctor’s IMC registration number, which many outpatient plans partially reimburse and which typically qualifies for 20% Irish Revenue Med 1 tax relief. Purely cosmetic aesthetic procedures carry 23% VAT and are not eligible for insurance reimbursement or Med 1 relief.',
  },
  {
    question: 'How is my medical and personal information protected?',
    answer:
      'All consultation requests and clinical notes are processed as special-category health data under EU GDPR Art. 9 and the Irish Data Protection Act 2018. Our online request form collects only minimal scheduling details (never full clinical diagnoses), and full clinical intake is handled securely once your appointment is confirmed.',
  },
  {
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'Appointments may be rescheduled or cancelled free of charge with at least 24 hours’ notice by telephone or email. For distance bookings by consumers, Irish Consumer Rights Act 2022 and S.I. No. 484/2013 cancellation rules are set out clearly in our Legal Notice and confirmation email.',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Online Triage & Minimal-Data Request',
    timing: '2 minutes online',
    detail:
      'Select your consultation category and preferred appointment window. Our website form collects scheduling details only, keeping sensitive clinical history protected until verified intake.',
  },
  {
    step: '02',
    title: 'Direct Reception Confirmation & Pre-Visit Checklist',
    timing: 'Within 2 working hours [DEMO SLA]',
    detail:
      'Our Merrion Square reception desk confirms your named IMC-registered physician, fee and VAT breakdown in writing, and sends optional consent-based appointment reminders.',
  },
  {
    step: '03',
    title: 'Unhurried Doctor-Led Consultation (30 to 60 mins)',
    timing: 'In-clinic at Dublin 2',
    detail:
      'Meet your named doctor in a discreet Georgian consulting suite for clinical examination, digital dermoscopy or facial anatomy review, and an honest written plan without pressure.',
  },
  {
    step: '04',
    title: 'Written Care Plan, Receipts & Direct Post-Visit Support',
    timing: 'Same-day summary & ongoing access',
    detail:
      'Receive your written clinical plan, itemised VAT/IMC receipt for insurer or Med 1 records (where medical), and direct access to our clinical aftercare desk for any post-visit questions.',
  },
];
