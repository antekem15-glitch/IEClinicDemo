import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../lib/router.jsx';
import { CLINIC } from '../data/clinicData.js';

const NAV_ITEMS = [
  { href: '/treatments', label: 'Treatments' },
  { href: '/team', label: 'Doctors & Team' },
  { href: '/fees', label: 'Fees & VAT' },
  { href: '/patient-journey', label: 'Patient Journey' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-teal-900/15 bg-white/95 backdrop-blur-sm">
      {/* Top Irish Medical Demo Disclosure & Direct Reception Strip */}
      <div className="bg-[#134E4A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="font-medium text-teal-50">
            <span className="mr-2 inline-block rounded-md bg-[#CCFBF1] px-2 py-0.5 font-bold text-[#134E4A]">
              IE CLINIC DEMO
            </span>
            Dublin 2 Aesthetic Medicine &amp; Private Doctors Demo · Fictional [DEMO] clinicians, CRO/IMC &amp; fee entries
          </p>
          <a
            href={CLINIC.phoneReceptionHref}
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white underline decoration-[#CCFBF1] underline-offset-4 hover:text-[#CCFBF1] whitespace-nowrap tabular-nums"
          >
            <span>Dublin 2 Reception:</span>
            <span>{CLINIC.phoneReception}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row (Miller's Law: 5 links + 1 CTA = 6 items) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-[#134E4A] no-underline whitespace-nowrap"
          aria-label="Merrion Square Aesthetics and Private Medicine Clinic Demo Home"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#134E4A] font-serif text-lg font-bold text-white"
          >
            M
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-bold tracking-tight text-[#134E4A]">
              Merrion Square Clinic <span className="font-sans text-xs font-bold text-[#0F766E]">[DEMO]</span>
            </span>
            <span className="text-xs font-medium text-[#334155]">
              Aesthetic Medicine &amp; Private Doctors · Dublin 2
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#CCFBF1] text-[#134E4A]'
                    : 'text-[#0F172A] hover:text-[#0F766E]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact#booking-form"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#BE123C] px-5 text-sm font-bold text-white transition-colors hover:bg-[#9F1239]"
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="clinic-mobile-nav-dialog"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-teal-900/20 bg-white px-4 text-sm font-bold text-[#134E4A] hover:bg-[#CCFBF1]/40"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu Dialog (<div role="dialog">, never <aside>) */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileOpen(false);
            }
          }}
        >
          <div
            id="clinic-mobile-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="flex h-full w-full max-w-sm flex-col justify-between bg-white p-6 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-serif text-lg font-bold text-[#134E4A]">
                  Merrion Square Clinic [DEMO]
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-[#134E4A] hover:bg-slate-100"
                >
                  Close
                </button>
              </div>

              <nav aria-label="Mobile clinic links" className="mt-6 flex flex-col gap-3">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  aria-current={pathname === '/' ? 'page' : undefined}
                  className={`flex min-h-[52px] items-center rounded-xl px-4 text-base font-semibold ${
                    pathname === '/'
                      ? 'bg-[#CCFBF1] text-[#134E4A]'
                      : 'border border-slate-200 text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  Home &amp; Consultation Triage
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={`flex min-h-[52px] items-center rounded-xl px-4 text-base font-semibold ${
                      pathname === item.href
                        ? 'bg-[#CCFBF1] text-[#134E4A]'
                        : 'border border-slate-200 text-[#0F172A] hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4 border-t border-slate-200 pt-5">
              <a
                href={CLINIC.phoneReceptionHref}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#134E4A] px-4 text-center text-sm font-bold text-white tabular-nums hover:bg-[#0F3D3A]"
              >
                Call Reception: {CLINIC.phoneReception}
              </a>
              <Link
                href="/contact#booking-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#BE123C] px-4 text-center text-sm font-bold text-white hover:bg-[#9F1239]"
              >
                Book Doctor Consultation
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
