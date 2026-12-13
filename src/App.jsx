import React, { Suspense, lazy, useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import HomePage from './pages/HomePage.jsx';

const TreatmentsPage = lazy(() => import('./pages/TreatmentsPage.jsx'));
const TeamPage = lazy(() => import('./pages/TeamPage.jsx'));
const FeesPage = lazy(() => import('./pages/FeesPage.jsx'));
const PatientJourneyPage = lazy(() => import('./pages/PatientJourneyPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const LegalNoticePage = lazy(() => import('./pages/LegalNoticePage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const AccessibilityPage = lazy(() => import('./pages/AccessibilityPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

const PAGE_TITLES = {
  '/': 'Merrion Square Aesthetics & Private Medicine Clinic [DEMO] | Dublin 2, Ireland',
  '/treatments': 'Treatments & Clinical Consultations | Merrion Square Clinic [DEMO]',
  '/team': 'IMC-Registered Doctors & Clinical Team | Merrion Square Clinic [DEMO]',
  '/fees': 'Transparent Fees, Irish VAT & Med 1 Guide | Merrion Square Clinic [DEMO]',
  '/patient-journey': 'Patient Journey & Preparation | Merrion Square Clinic [DEMO]',
  '/contact': 'Book Consultation & Dublin 2 Reception | Merrion Square Clinic [DEMO]',
  '/legal-notice': 'Legal Notice & Corporate Disclosures (Ireland) | Merrion Square Clinic [DEMO]',
  '/privacy': 'Privacy Policy & Health Data Notice (EU GDPR) | Merrion Square Clinic [DEMO]',
  '/accessibility': 'Accessibility Statement (WCAG 2.2 AA) | Merrion Square Clinic [DEMO]',
};

function RouteView() {
  const { pathname } = useRouter();

  useEffect(() => {
    document.title =
      PAGE_TITLES[pathname] || 'Page Not Found (404) | Merrion Square Clinic [DEMO]';
  }, [pathname]);

  let content;
  switch (pathname) {
    case '/':
      content = <HomePage />;
      break;
    case '/treatments':
      content = <TreatmentsPage />;
      break;
    case '/team':
      content = <TeamPage />;
      break;
    case '/fees':
      content = <FeesPage />;
      break;
    case '/patient-journey':
      content = <PatientJourneyPage />;
      break;
    case '/contact':
      content = <ContactPage />;
      break;
    case '/legal-notice':
      content = <LegalNoticePage />;
      break;
    case '/privacy':
      content = <PrivacyPage />;
      break;
    case '/accessibility':
      content = <AccessibilityPage />;
      break;
    default:
      content = <NotFoundPage />;
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 text-center text-base font-semibold text-[#134E4A]">
          Loading clinical page...
        </div>
      }
    >
      {content}
    </Suspense>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-[70vh]">
          <RouteView />
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </RouterProvider>
  );
}
