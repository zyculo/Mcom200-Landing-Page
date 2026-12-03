import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import {
  UPCOMING_DEPARTURES,
  type ServiceInquiryKind,
} from '../data/expeditionData';

interface ServiceInquiryModalProps {
  kind: ServiceInquiryKind | null;
  onClose: () => void;
  onSelectFeaturedBooking: () => void;
}

const MODAL_CONTENT: Record<
  Exclude<ServiceInquiryKind, 'departures'>,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    optionLabel: string;
    options: string[];
    submitLabel: string;
  }
> = {
  fleet: {
    eyebrow: '4X4 OVERLAND CHARTER',
    title: 'Request a Mountain Fleet',
    subtitle:
      'Dedicated Toyota Prados, Land Cruisers, and Grand Cabins with veteran Karakoram drivers.',
    optionLabel: 'Preferred vehicle',
    options: [
      'Toyota Prado TZ (Up to 5 guests)',
      'Toyota Land Cruiser V8 (Up to 6 guests)',
      'Toyota Grand Cabin (Up to 12 guests)',
      'Toyota Coaster Saloon (Up to 24 guests)',
    ],
    submitLabel: 'Request Fleet Availability',
  },
  custom: {
    eyebrow: 'CUSTOM PRIVATE & FAMILY TRIPS',
    title: 'Plan Your Private Route',
    subtitle:
      'Hand-picked lodges, domestic flights, and private guides built around your family or crew calendar.',
    optionLabel: 'Target region',
    options: [
      'Skardu, Shigar & Deosai',
      'Hunza, Attabad & Khunjerab',
      'Fairy Meadows & Nanga Parbat',
      'Swat, Kalam & Kumrat Valley',
    ],
    submitLabel: 'Request Custom Itinerary',
  },
  corporate: {
    eyebrow: 'CORPORATE & UNIVERSITY RETREATS',
    title: 'Get a Group Retreat Quote',
    subtitle:
      'Turnkey offsites and student expeditions with private coaches, safety marshals, and media coverage.',
    optionLabel: 'Group size',
    options: [
      '15–25 Travelers',
      '26–40 Travelers',
      '41–60 Travelers',
      '60+ Multi-Coach Delegation',
    ],
    submitLabel: 'Request Group Quote',
  },
};

export function ServiceInquiryModal({
  kind,
  onClose,
  onSelectFeaturedBooking,
}: ServiceInquiryModalProps) {
  const [selectedOption, setSelectedOption] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredMonth, setPreferredMonth] = useState('January 2027');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!kind) return;
    setError('');
    setSubmittedRef(null);
    setNotes('');
    if (kind !== 'departures') {
      setSelectedOption(MODAL_CONTENT[kind].options[0]);
    }
  }, [kind]);

  useEffect(() => {
    if (!kind) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [kind, onClose]);

  if (!kind) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedDigits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setError('Please enter a valid 10+ digit WhatsApp number.');
      return;
    }
    setError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`HMR-${randomCode}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-hero-dark/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-medium tracking-wider text-light-primary">
              {kind === 'departures'
                ? 'SEASONAL CALENDAR · 2026–2027'
                : MODAL_CONTENT[kind].eyebrow}
            </span>
            <h3
              id="service-modal-title"
              className="font-headline text-2xl font-semibold text-light-on-surface"
            >
              {kind === 'departures'
                ? 'Upcoming Group Departures'
                : MODAL_CONTENT[kind].title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {kind === 'departures' ? (
            <div className="flex flex-col gap-4">
              <p className="font-body text-sm text-light-on-surface-variant">
                Small-group departures led by Humraah mountain captains. Pick an upcoming route or lock a seat on our December Skardu trek.
              </p>

              <div className="flex flex-col divide-y divide-light-outline-variant rounded-md border border-light-outline-variant bg-light-surface">
                {UPCOMING_DEPARTURES.map((trip) => (
                  <div
                    key={trip.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-light-primary">
                        <span>{trip.dates}</span>
                        <span aria-hidden="true">·</span>
                        <span>{trip.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{trip.seatsLeft} seats left</span>
                      </div>
                      <h4 className="font-title text-base font-semibold text-light-on-surface">
                        {trip.title}
                      </h4>
                      <p className="font-body text-xs text-light-on-surface-variant">
                        {trip.highlight} ({trip.departurePoint})
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="font-mono text-sm font-medium text-light-on-surface tabular-nums">
                        PKR {trip.pricePkr.toLocaleString('en-PK')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectFeaturedBooking();
                        }}
                        className="px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        Hold Seat
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : submittedRef ? (
            <div className="flex flex-col gap-4 py-2">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-title text-base font-semibold">
                    Inquiry Logged · Ref {submittedRef}
                  </span>
                </div>
                <p className="font-body text-sm text-light-on-surface-variant">
                  Thank you, <strong className="text-light-on-surface">{name}</strong>. Our FCCU &amp; Islamabad dispatch coordinators will message{' '}
                  <span className="font-mono text-xs text-light-on-surface tabular-nums">
                    {phone}
                  </span>{' '}
                  on WhatsApp within 2 hours with a tailored plan for{' '}
                  <strong className="text-light-on-surface">{selectedOption}</strong> ({preferredMonth}).
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <p className="font-body text-sm text-light-on-surface-variant">
                {MODAL_CONTENT[kind].subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inquiry-option"
                    className="font-label text-xs font-medium text-light-on-surface"
                  >
                    {MODAL_CONTENT[kind].optionLabel}
                  </label>
                  <select
                    id="inquiry-option"
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3 py-2.5 text-sm focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  >
                    {MODAL_CONTENT[kind].options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inquiry-month"
                    className="font-label text-xs font-medium text-light-on-surface"
                  >
                    Preferred travel window
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="inquiry-month"
                      value={preferredMonth}
                      onChange={(e) => setPreferredMonth(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface pl-9 pr-3 py-2.5 text-sm focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                    >
                      <option value="December 2026">December 2026</option>
                      <option value="January 2027">January 2027</option>
                      <option value="February 2027">February 2027</option>
                      <option value="Spring 2027 (Mar–May)">Spring 2027 (Mar–May)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="font-label text-xs font-medium text-light-on-surface"
                  >
                    Full name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Abdul Raheem Khan"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2.5 text-sm focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inquiry-phone"
                    className="font-label text-xs font-medium text-light-on-surface"
                  >
                    WhatsApp number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03194790550"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2.5 text-sm tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-notes"
                  className="font-label text-xs font-medium text-light-on-surface"
                >
                  Route notes or pickup city (optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Departure from Lahore / Islamabad, lodge preferences, or flight connections..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2 text-sm focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 resize-none"
                />
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-md bg-light-error-container px-3.5 py-2 text-xs font-medium text-light-on-error-container"
                >
                  {error}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-md border border-light-outline-variant text-light-on-surface font-label text-sm font-medium hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {MODAL_CONTENT[kind].submitLabel}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
