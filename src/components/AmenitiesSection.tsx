import { useState } from 'react';
import { AMENITIES, AMENITY_FILTERS, type AmenityCategory } from '../data/propertyData';

export function AmenitiesSection() {
  const [activeFilter, setActiveFilter] = useState<AmenityCategory>('all');

  const visibleAmenities =
    activeFilter === 'all'
      ? AMENITIES
      : AMENITIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="amenities"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-10"
    >
      <div className="max-w-3xl mx-auto px-4 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
            Clubhouse &amp; Campus
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Amenities <span className="italic font-semibold">Included</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Amenity categories">
          {AMENITY_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 font-label text-label-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-variant'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleAmenities.map((item) => (
            <div
              key={item.title}
              className="bg-light-surface-container-lowest border border-light-outline-variant p-4 rounded-none flex items-start gap-3"
            >
              <span
                className={`material-symbols-outlined text-headline-md shrink-0 ${
                  item.accent ? 'text-light-tertiary' : 'text-light-primary'
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-title-md text-light-on-surface">
                  {item.title}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
