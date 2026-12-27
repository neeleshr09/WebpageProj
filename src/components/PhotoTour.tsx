import { useState, useEffect, useCallback, useRef } from 'react';
import { TOUR_STOPS } from '../data/propertyData';
import { PropertyImage } from './PropertyImage';

export function PhotoTour() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  const stop = TOUR_STOPS[currentIdx];

  const goTo = useCallback((idx: number) => {
    setCurrentIdx((idx + TOUR_STOPS.length) % TOUR_STOPS.length);
  }, []);

  const goPrev = useCallback(() => goTo(currentIdx - 1), [currentIdx, goTo]);
  const goNext = useCallback(() => goTo(currentIdx + 1), [currentIdx, goTo]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen, goPrev, goNext]);

  useEffect(() => {
    if (lightboxOpen) {
      activeThumbRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [currentIdx, lightboxOpen]);

  return (
    <section id="house-tour" className="max-w-3xl mx-auto px-4 py-10 flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-tertiary uppercase tracking-wider">
            Actual Flat Walkthrough
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Inside This <span className="italic font-semibold">1,245 sq.ft</span> Home
          </h2>
        </div>
        <span className="font-label text-label-sm text-light-primary bg-light-surface-variant px-3 py-1.5 rounded-full tabular-nums shrink-0">
          {currentIdx + 1} / {TOUR_STOPS.length}
        </span>
      </div>

      {/* Tour Stage Card */}
      <article className="border border-light-outline-variant bg-light-surface-container-lowest rounded-none overflow-hidden">
        <div className="relative aspect-[4/3] bg-light-surface-container group">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand photo: ${stop.title}`}
            className="block w-full h-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <PropertyImage
              src={stop.img}
              alt={stop.alt}
              loading="eager"
              fallbackLabel={stop.zone}
              fallbackTitle={stop.title}
              className="w-full h-full object-cover"
            />
          </button>
          <div className="absolute top-3 left-3 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-primary px-3 py-1 font-label text-label-sm">
              {stop.zone}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-light-on-surface/75 text-light-surface-container-lowest px-3 py-1.5 font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-light-on-surface/90 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              open_in_full
            </span>
            <span>View Full</span>
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              {stop.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {stop.desc}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-2 font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
            >
              <span>Next Photo</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Tour Thumbnails Grid (All 22 Photos) */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2" role="listbox" aria-label="Property tour photos">
        {TOUR_STOPS.map((item, idx) => {
          const isActive = idx === currentIdx;
          return (
            <button
              key={item.id}
              ref={isActive ? activeThumbRef : null}
              type="button"
              role="option"
              aria-selected={isActive}
              onClick={() => goTo(idx)}
              className={`flex flex-col gap-1 text-left bg-light-surface-container-lowest p-1 rounded-none cursor-pointer transition-colors duration-state-change ease-state-change ${
                isActive
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant hover:border-light-primary/60'
              }`}
            >
              <PropertyImage
                src={item.img}
                alt={item.alt}
                fallbackLabel={String(item.id).padStart(2, '0')}
                className="w-full aspect-square object-cover"
              />
              <span
                className={`font-label text-label-sm truncate ${
                  isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={stop.title}
          className="fixed inset-0 z-50 bg-light-on-surface/95 flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-label text-label-sm text-light-inverse-primary bg-light-primary-container px-3 py-1 rounded-full shrink-0 tabular-nums">
                {currentIdx + 1} / {TOUR_STOPS.length}
              </span>
              <span className="font-headline text-title-md text-light-surface-container-lowest truncate">
                {stop.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen gallery"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant/40 text-light-surface-container-lowest hover:bg-light-surface-container-lowest/15 transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div
            className="relative max-w-5xl w-full mx-auto flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <PropertyImage
              src={stop.img}
              alt={stop.alt}
              loading="eager"
              fallbackLabel={stop.zone}
              fallbackTitle={stop.title}
              className="max-h-full max-w-full object-contain border border-light-outline-variant/20"
            />
          </div>

          <div
            className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-body text-body-md text-light-surface-container-high max-w-xl">
              {stop.desc}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-light-surface-container-lowest/40 text-light-surface-container-lowest px-4 py-2 font-label text-label-lg hover:bg-light-surface-container-lowest/15 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-5 py-2 font-label text-label-lg hover:bg-light-on-tertiary-container transition-colors cursor-pointer"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
