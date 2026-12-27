import { useState, useEffect, type FormEvent } from 'react';
import { VISIT_SLOTS } from '../data/propertyData';

interface SavedVisitRequest {
  name: string;
  phone: string;
  slotLabel: string;
}

const STORAGE_KEY = 'ramky_kosmos_visit_request';

export function VisitForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState(VISIT_SLOTS[0].value);
  const [confirmation, setConfirmation] = useState<SavedVisitRequest | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SavedVisitRequest;
        if (parsed && parsed.name && parsed.slotLabel) {
          setConfirmation(parsed);
        }
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim() || 'Guest';
    const trimmedPhone = phone.trim();
    const slotObj = VISIT_SLOTS.find((s) => s.value === slot) ?? VISIT_SLOTS[0];
    const request: SavedVisitRequest = {
      name: trimmedName,
      phone: trimmedPhone,
      slotLabel: slotObj.label,
    };
    setConfirmation(request);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    } catch {
      // ignore storage write errors
    }
  };

  return (
    <section
      id="book-visit"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-10"
    >
      <div className="max-w-3xl mx-auto px-4 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-tertiary uppercase tracking-wider">
            Tower A · 1,245 sq.ft West Facing
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Schedule Your <span className="italic font-semibold">Flat Visit</span>
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Request the floor plan, society maintenance breakdown, and an in-person walkthrough.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-light-surface-container-lowest border border-light-outline-variant p-5 rounded-none flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="buyer-name" className="font-label text-label-lg text-light-on-surface">
                Full Name
              </label>
              <input
                id="buyer-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Karthik Reddy"
                className="w-full rounded border border-light-outline bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="buyer-phone" className="font-label text-label-lg text-light-on-surface">
                Phone / WhatsApp
              </label>
              <input
                id="buyer-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98490 00000"
                className="w-full rounded border border-light-outline bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="unit-focus" className="font-label text-label-lg text-light-on-surface">
                Unit &amp; Facing
              </label>
              <input
                id="unit-focus"
                type="text"
                value="1,245 sq.ft · West Facing · Tower A"
                readOnly
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-mono text-mono-sm text-light-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="visit-slot" className="font-label text-label-lg text-light-on-surface">
                Preferred Visit Day
              </label>
              <select
                id="visit-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded border border-light-outline bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                {VISIT_SLOTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              event_available
            </span>
            <span>Request Walkthrough &amp; Details</span>
          </button>

          {confirmation && (
            <div className="bg-light-surface-variant border border-light-primary p-4 rounded-none flex items-start gap-3">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-title-md text-light-primary">
                  Visit Request Received
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Thank you, {confirmation.name}. Your walkthrough request for the 1,245 sq.ft West-facing 2 BHK (Tower A) on {confirmation.slotLabel} is noted.
                </span>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
