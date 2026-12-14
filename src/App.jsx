import React, { useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import HomePage from './pages/HomePage.jsx';
import TreatmentsPage from './pages/TreatmentsPage.jsx';
import TeamPage from './pages/TeamPage.jsx';
import FeesPage from './pages/FeesPage.jsx';
import PatientJourneyPage from './pages/PatientJourneyPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LegalNoticePage from './pages/LegalNoticePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import AccessibilityPage from './pages/AccessibilityPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export const PAGE_TITLES = {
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

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/treatments':
      return <TreatmentsPage />;
    case '/team':
      return <TeamPage />;
    case '/fees':
      return <FeesPage />;
    case '/patient-journey':
      return <PatientJourneyPage />;
    case '/contact':
      return <ContactPage />;
    case '/legal-notice':
      return <LegalNoticePage />;
    case '/privacy':
      return <PrivacyPage />;
    case '/accessibility':
      return <AccessibilityPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App({ initialPath } = {}) {
  return (
    <RouterProvider initialPath={initialPath}>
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
