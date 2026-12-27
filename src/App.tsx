/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  HERO_IMAGE,
  HERO_IMAGE_ALT,
  TOUR_STOPS,
  UNIT_SPECS,
  FLAT_HIGHLIGHTS,
  BUYER_ADVANTAGES,
  NEARBY_PLACES,
  MARKET_STATS,
} from './data/propertyData';
import { PropertyImage } from './components/PropertyImage';
import { PhotoTour } from './components/PhotoTour';
import { AmenitiesSection } from './components/AmenitiesSection';
import { VisitForm } from './components/VisitForm';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface pb-20 md:pb-0">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-4 min-h-16 py-2 flex items-center justify-between gap-2">
          <a href="#top" className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-light-primary leading-tight truncate">
              Ramky One Kosmos
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tracking-wider uppercase truncate">
              1,245 sq.ft · West 2 BHK
            </span>
          </a>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#house-tour"
              className="inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-label text-label-sm text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant"
            >
              Photo Tour
            </a>
            <a
              href="#book-visit"
              className="inline-flex items-center justify-center rounded-full bg-light-tertiary text-light-on-tertiary px-4 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-on-tertiary-container"
            >
              Book Visit
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-light-on-surface">
          <div className="relative min-h-[460px] flex flex-col justify-end">
            <PropertyImage
              src={HERO_IMAGE}
              alt={HERO_IMAGE_ALT}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/95 via-light-on-surface/75 to-light-on-surface/35" />
            <div className="relative z-10 max-w-3xl w-full mx-auto px-4 pt-20 pb-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start rounded-full bg-light-tertiary text-light-on-tertiary px-3.5 py-1.5">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  wb_sunny
                </span>
                <span className="font-label text-label-sm uppercase tracking-wider">
                  Tower A · West Facing · 1,245 sq.ft
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-headline italic text-title-md text-light-surface-container-lowest">
                  “Close to Town, Closer to Nature”
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-surface-container-lowest text-balance">
                  Sunlit <span className="italic font-semibold">2 BHK</span> Residence in Nallagandla
                </h1>
                <p className="font-body text-body-md text-light-surface-container-high max-w-prose text-pretty">
                  Ready-to-move 1,245 sq.ft West-facing home in a 15-acre gated community—complete
                  with modular kitchen, wardrobes, sunlit balcony, and 500 kW rooftop solar.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#book-visit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-5 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-on-tertiary-container"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    calendar_month
                  </span>
                  <span>Schedule Visit</span>
                </a>
                <a
                  href="#house-tour"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-surface-container-lowest/70 bg-light-on-surface/55 text-light-surface-container-lowest px-5 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-on-surface/80"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    photo_library
                  </span>
                  <span>{TOUR_STOPS.length} Tour Photos</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Unit Key Spec Strip */}
        <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-light-outline-variant">
            {UNIT_SPECS.map((spec) => (
              <div key={spec.label} className="p-4 flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  {spec.label}
                </span>
                <span
                  className={`font-headline text-title-lg ${
                    spec.accent ? 'text-light-tertiary' : 'text-light-primary'
                  } ${spec.tabular ? 'tabular-nums' : ''}`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive 22-Photo Tour */}
        <PhotoTour />

        {/* Flat & Community Highlights */}
        <section
          id="highlights"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-10"
        >
          <div className="max-w-3xl mx-auto px-4 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Flat &amp; Community Highlights
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Thoughtfully Fitted, <span className="italic font-semibold">Move-In</span> Ready
              </h2>
            </div>

            {/* 500 kW Solar Banner */}
            <div className="bg-light-primary text-light-on-primary p-5 border border-light-primary rounded-none flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-headline-md text-light-inverse-primary"
                    aria-hidden="true"
                  >
                    solar_power
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-inverse-primary">
                    Commissioned Oct 2026
                  </span>
                </div>
                <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3 py-1 font-label text-label-sm shrink-0">
                  All Rooftops
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary">
                500 kW Mega Rooftop Solar Plant
              </h3>
              <p className="font-body text-body-md text-light-inverse-on-surface text-pretty">
                Live across every tower rooftop in Ramky One Kosmos—powering lifts, corridor
                lighting, water pumps, and clubhouse loads to significantly reduce monthly society
                maintenance.
              </p>
            </div>

            {/* 4-Cell Flat & Project Highlight Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FLAT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant p-4 rounded-none flex flex-col gap-1.5"
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-light-primary"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`font-headline text-title-lg text-light-on-surface ${
                      item.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Smart Buyer Advantage */}
        <section id="benefits" className="max-w-3xl mx-auto px-4 py-10 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-tertiary uppercase tracking-wider">
              Smart Buyer Advantage
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Why This <span className="italic font-semibold">1,245 sq.ft</span> 2 BHK
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BUYER_ADVANTAGES.map((adv) => (
              <article
                key={adv.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant p-5 rounded-none flex flex-col gap-2"
              >
                <div
                  className={`flex items-center gap-2 ${
                    adv.accent ? 'text-light-tertiary' : 'text-light-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {adv.icon}
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider">
                    {adv.eyebrow}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">{adv.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {adv.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Filterable Amenities */}
        <AmenitiesSection />

        {/* Nearby Area & Market Growth */}
        <section id="location-growth" className="max-w-3xl mx-auto px-4 py-10 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Nearby Area · Nallagandla
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Everything Within <span className="italic font-semibold">Minutes</span>
              </h2>
            </div>
            <ul className="border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant rounded-none">
              {NEARBY_PLACES.map((place) => (
                <li key={place.title} className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        place.accent ? 'text-light-tertiary' : 'text-light-primary'
                      }`}
                      aria-hidden="true"
                    >
                      {place.icon}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-headline text-title-md text-light-on-surface">
                        {place.title}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {place.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`font-label text-label-sm px-3 py-1 rounded-full tabular-nums shrink-0 ${
                      place.accent
                        ? 'text-light-tertiary bg-light-tertiary-container'
                        : 'text-light-primary bg-light-surface-variant'
                    }`}
                  >
                    {place.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Market Growth Card */}
          <div className="bg-light-primary text-light-on-primary p-6 rounded-none flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-inverse-primary">
                Market Growth · 2022–2026
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Appreciation in <span className="italic font-semibold">West Hyderabad</span>
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-3 border-y border-light-on-primary/20 py-4">
              {MARKET_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1 min-w-0">
                  <span
                    className={`font-display text-title-lg tabular-nums ${
                      stat.highlight ? 'text-light-inverse-primary' : 'text-light-on-primary'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="font-label text-label-sm text-light-inverse-primary">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-label-sm">
                <span className="font-label text-light-inverse-on-surface">
                  2022 · ₹7,850 / sq.ft
                </span>
                <span className="font-label text-light-inverse-primary tabular-nums">Baseline</span>
              </div>
              <div className="w-full h-2 bg-light-primary-container">
                <div className="h-2 bg-light-inverse-primary w-7/12" />
              </div>
              <div className="flex items-center justify-between text-label-sm pt-1">
                <span className="font-label text-light-inverse-on-surface">
                  2026 · ₹10,955 / sq.ft
                </span>
                <span className="font-label text-light-inverse-primary tabular-nums">
                  Neopolis &amp; ORR Boost
                </span>
              </div>
              <div className="w-full h-2 bg-light-primary-container">
                <div className="h-2 bg-light-surface-container-lowest w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Book Private Visit Form */}
        <VisitForm />
      </main>

      {/* Footer */}
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-8 px-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-title-lg text-light-inverse-on-surface">
              Ramky One Kosmos · Tower A
            </span>
            <span className="font-body text-body-md text-light-outline-variant">
              Ramky One Kosmos Road, Nallagandla – Tellapur, Serilingampally, Hyderabad 500019
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-on-surface-variant/40">
            <span className="font-label text-label-sm text-light-outline-variant">
              1,245 sq.ft · West Facing · 2 BHK
            </span>
            <span className="font-label text-label-sm text-light-inverse-primary">
              500 kW Solar Live · Oct 2026
            </span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-4 py-3">
        <div className="max-w-3xl mx-auto">
          <a
            href="#book-visit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-4 py-2.5 font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span>Book Visit</span>
          </a>
        </div>
      </div>
    </div>
  );
}
