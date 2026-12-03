import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  ChevronDown,
  Compass,
  Map,
  Mountain,
  RotateCcw,
  Users,
} from 'lucide-react';
import { HumraahLogo } from './components/HumraahLogo';
import { ImageWithFallback } from './components/ImageWithFallback';
import { ServiceInquiryModal } from './components/ServiceInquiryModal';
import {
  ASSETS,
  FEATURED_EXPEDITION,
  ITINERARY_DAYS,
  TRUST_METRICS,
  type ServiceInquiryKind,
} from './data/expeditionData';

interface BookingReceipt {
  reference: string;
  name: string;
  phone: string;
  seats: number;
  totalPkr: number;
}

const STORAGE_KEY = 'humraah_skardu_seats_left';

export default function App() {
  const [seatsLeft, setSeatsLeft] = useState<number>(() => {
    if (typeof window === 'undefined') return FEATURED_EXPEDITION.initialSeatsLeft;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const parsed = saved !== null ? Number.parseInt(saved, 10) : Number.NaN;
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= FEATURED_EXPEDITION.initialSeatsLeft) {
      return parsed;
    }
    return FEATURED_EXPEDITION.initialSeatsLeft;
  });

  const [openDays, setOpenDays] = useState<Record<string, boolean>>({
    'days-01-02': true,
    'day-03': false,
    'day-04': false,
    'day-05': false,
  });

  const [travelerName, setTravelerName] = useState('');
  const [travelerPhone, setTravelerPhone] = useState('');
  const [selectedSeats, setSelectedSeats] = useState<number>(1);
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [activeModal, setActiveModal] = useState<ServiceInquiryKind | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(seatsLeft));
  }, [seatsLeft]);

  useEffect(() => {
    if (seatsLeft > 0 && selectedSeats > seatsLeft) {
      setSelectedSeats(seatsLeft);
    }
  }, [seatsLeft, selectedSeats]);

  const toggleDay = (dayId: string) => {
    setOpenDays((prev) => ({
      ...prev,
      [dayId]: !prev[dayId],
    }));
  };

  const allExpanded = ITINERARY_DAYS.every((day) => openDays[day.id]);

  const toggleAllDays = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    for (const day of ITINERARY_DAYS) {
      updated[day.id] = nextState;
    }
    setOpenDays(updated);
  };

  const scrollToBooking = () => {
    const el = document.getElementById('reserve-tour');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('traveler-name');
    if (nameInput instanceof HTMLInputElement) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
    }
  };

  const handleBookingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedDigits = travelerPhone.replace(/\D/g, '');

    if (travelerName.trim().length < 2) {
      setFormError('Please enter your full name to hold a seat.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setFormError('Please enter a valid 10+ digit WhatsApp number (e.g. 03194790550).');
      return;
    }

    const seatsRequested = seatsLeft > 0 ? Math.min(selectedSeats, seatsLeft) : selectedSeats;
    const totalPkr = seatsRequested * FEATURED_EXPEDITION.pricePerPerson;
    const refNumber = `HMR-2612-${Math.floor(1000 + Math.random() * 9000)}`;

    setFormError('');
    setReceipt({
      reference: refNumber,
      name: travelerName.trim(),
      phone: travelerPhone.trim(),
      seats: seatsRequested,
      totalPkr,
    });

    if (seatsLeft > 0) {
      setSeatsLeft((prev) => Math.max(0, prev - seatsRequested));
    }
  };

  const handleResetDemo = () => {
    setSeatsLeft(FEATURED_EXPEDITION.initialSeatsLeft);
    setSelectedSeats(1);
    setTravelerName('');
    setTravelerPhone('');
    setFormError('');
    setReceipt(null);
  };

  const seatOptionsCount = seatsLeft > 0 ? seatsLeft : 4;
  const estimatedTotal = selectedSeats * FEATURED_EXPEDITION.pricePerPerson;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Hero & Transparent Navigation */}
      <header className="relative bg-hero-dark text-on-hero-dark overflow-hidden">
        <ImageWithFallback
          src={ASSETS.heroKarakoram}
          alt="Golden hour light over snow-capped Karakoram peaks in Hunza Valley"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
          fallbackLabel="KARAKORAM RANGE · NORTHERN PAKISTAN"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-hero-dark/80 via-hero-dark/45 to-hero-dark/95"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Top Navigation (Strict 3-zone contract) */}
          <nav
            aria-label="Primary"
            className="flex items-center justify-between gap-8 py-5 border-b border-light-outline-variant/20"
          >
            <a
              href="#"
              className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <HumraahLogo className="h-14 w-auto shrink-0" />
              <div className="flex flex-col">
                <span className="font-title text-lg font-semibold text-on-hero-dark tracking-tight whitespace-nowrap shrink-0">
                  Humraah Travel
                </span>
                <span className="font-mono text-[11px] font-medium tracking-wider text-accent whitespace-nowrap shrink-0">
                  Not just tours, we create vibes
                </span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#next-tour"
                className="font-label text-sm font-medium text-on-hero-dark/90 hover:text-accent hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Next Tour
              </a>
              <a
                href="#services"
                className="font-label text-sm font-medium text-on-hero-dark/90 hover:text-accent hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Our Services
              </a>
              <a
                href="#why-humraah"
                className="font-label text-sm font-medium text-on-hero-dark/90 hover:text-accent hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Why Humraah
              </a>
            </div>

            <div className="flex items-center shrink-0">
              <a
                href="#reserve-tour"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-accent text-on-accent font-label text-sm font-semibold hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-hero-dark transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Reserve Seat
              </a>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <p className="font-mono text-xs font-medium tracking-wider text-accent">
                {FEATURED_EXPEDITION.departureBanner}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.13] tracking-[-0.015em] font-bold text-on-hero-dark text-balance max-w-3xl">
                Travel the high passes with companions who know every bend.
              </h1>

              <p className="font-body text-base leading-relaxed text-on-hero-dark/85 max-w-prose text-pretty">
                Small-group mountain expeditions and bespoke overland journeys
                across Skardu, Hunza, and Swat — led by local guides who grew up
                on these trails.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#next-tour"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Next Tour</span>
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-on-hero-dark/40 bg-hero-dark/60 text-on-hero-dark font-label text-sm font-semibold hover:bg-hero-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>See Our Services</span>
                </a>
              </div>
            </div>

            {/* Compact Hero Departure Highlight */}
            <div className="lg:col-span-4">
              <div className="rounded-md border border-on-hero-dark/20 bg-hero-dark/85 p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-accent">
                    UPCOMING EXPEDITION
                  </span>
                  <span
                    role="status"
                    className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-medium tabular-nums whitespace-nowrap shrink-0"
                  >
                    {seatsLeft > 0 ? `${seatsLeft} SEATS LEFT` : 'WAITLIST OPEN'}
                  </span>
                </div>

                <h2 className="font-title text-xl font-semibold text-on-hero-dark">
                  {FEATURED_EXPEDITION.shortTitle}
                </h2>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-on-hero-dark/15">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[11px] tracking-wider text-on-hero-dark/65">
                      DATES
                    </span>
                    <span className="font-mono text-[13px] font-medium text-on-hero-dark tabular-nums">
                      {FEATURED_EXPEDITION.datesLong}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[11px] tracking-wider text-on-hero-dark/65">
                      PER PERSON
                    </span>
                    <span className="font-mono text-[13px] font-medium text-accent tabular-nums">
                      PKR {FEATURED_EXPEDITION.pricePerPerson.toLocaleString('en-PK')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* SECTION 1: NEXT TOUR DETAILS */}
        <section
          id="next-tour"
          className="py-16 lg:py-20 bg-light-surface border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium tracking-wider text-light-primary">
                  NEXT TOUR DETAILS
                </span>
                <h2 className="font-headline text-[28px] md:text-[44px] leading-tight tracking-[-0.015em] font-semibold text-light-on-surface text-balance">
                  {FEATURED_EXPEDITION.fullTitle}
                </h2>
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant max-w-md text-pretty">
                Five unhurried days tracing the Indus River from Chilas to
                Baltistan&apos;s high-altitude lakes, apricot orchards, and
                17th-century forts.
              </p>
            </div>

            {/* Asymmetric 2-Column Spotlight */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Photo, Key Specs & Day-by-Day Itinerary */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <ImageWithFallback
                    src={ASSETS.skarduLake}
                    alt="Turquoise glacial waters of Upper Kachura Lake in Skardu surrounded by mountain peaks"
                    className="w-full h-80 object-cover"
                    fallbackLabel="UPPER KACHURA LAKE · SKARDU"
                  />
                  <div className="p-5 border-t border-light-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {FEATURED_EXPEDITION.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col gap-1">
                        <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant">
                          {spec.label}
                        </span>
                        <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Day-by-Day Itinerary Accordion */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline text-[28px] leading-9 font-semibold text-light-on-surface">
                      Route &amp; Itinerary
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant tabular-nums">
                        {FEATURED_EXPEDITION.datesShort}
                      </span>
                      <button
                        type="button"
                        onClick={toggleAllDays}
                        className="font-label text-xs font-semibold text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                      >
                        {allExpanded ? 'Collapse all' : 'Expand all'}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col divide-y divide-light-outline-variant rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                    {ITINERARY_DAYS.map((day) => {
                      const isOpen = Boolean(openDays[day.id]);
                      return (
                        <div key={day.id}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`panel-${day.id}`}
                            onClick={() => toggleDay(day.id)}
                            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                          >
                            <div className="flex flex-wrap items-center gap-3 min-w-0">
                              <span className="font-mono text-[11px] font-medium tracking-wider text-light-primary tabular-nums whitespace-nowrap shrink-0">
                                {day.dayLabel}
                              </span>
                              <span className="font-title text-base font-semibold text-light-on-surface">
                                {day.title}
                              </span>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {isOpen ? (
                            <div
                              id={`panel-${day.id}`}
                              className="px-5 pb-4 pt-1 flex flex-col gap-1.5"
                            >
                              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                                {day.description}
                              </p>
                              {day.elevation ? (
                                <span className="font-mono text-[11px] text-light-outline tabular-nums">
                                  Max elevation · {day.elevation}
                                </span>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Booking Summary & Inclusions Card */}
              <div id="reserve-tour" className="lg:col-span-5 lg:sticky lg:top-8">
                <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 md:p-8 flex flex-col gap-6">
                  <header className="flex flex-col gap-2 pb-5 border-b border-light-outline-variant">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-light-tertiary">
                        {FEATURED_EXPEDITION.seasonLabel}
                      </span>
                      <span
                        role="status"
                        className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-medium tabular-nums whitespace-nowrap shrink-0"
                      >
                        {seatsLeft > 0 ? `${seatsLeft} SEATS LEFT` : 'WAITLIST OPEN'}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pt-2">
                      <h3 className="font-headline text-[28px] leading-9 font-semibold text-light-primary tabular-nums">
                        PKR {FEATURED_EXPEDITION.pricePerPerson.toLocaleString('en-PK')}
                      </h3>
                      <span className="font-body text-xs text-light-on-surface-variant">
                        per traveler · twin sharing
                      </span>
                    </div>
                  </header>

                  <div className="flex flex-col gap-4">
                    <h4 className="font-title text-base font-semibold text-light-on-surface">
                      What is included
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {FEATURED_EXPEDITION.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quick Seat Hold Form */}
                  {receipt ? (
                    <div
                      role="status"
                      className="pt-5 border-t border-light-outline-variant flex flex-col gap-4"
                    >
                      <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium tracking-wider text-light-primary">
                            HOLD CONFIRMED · {receipt.reference}
                          </span>
                          <CheckCircle2
                            className="w-4 h-4 text-light-primary shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="font-body text-sm text-light-on-surface">
                          Seat request received for <strong>{receipt.name}</strong> (
                          <span className="tabular-nums">{receipt.seats}</span>{' '}
                          {receipt.seats === 1 ? 'Traveler' : 'Travelers'} ·{' '}
                          <span className="font-mono text-xs tabular-nums">
                            PKR {receipt.totalPkr.toLocaleString('en-PK')}
                          </span>
                          ).
                        </p>
                        <p className="font-body text-xs text-light-on-surface-variant">
                          Our FCCU &amp; Islamabad desk will message{' '}
                          <span className="font-mono text-light-on-surface tabular-nums">
                            {receipt.phone}
                          </span>{' '}
                          on WhatsApp within 2 hours to confirm.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setReceipt(null)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          Hold Another Seat
                        </button>
                        <button
                          type="button"
                          onClick={handleResetDemo}
                          className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-2 py-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reset availability</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      id="booking-form"
                      onSubmit={handleBookingSubmit}
                      noValidate
                      className="pt-5 border-t border-light-outline-variant flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="traveler-name"
                          className="font-label text-xs font-medium text-light-on-surface"
                        >
                          Full name
                        </label>
                        <input
                          id="traveler-name"
                          type="text"
                          required
                          value={travelerName}
                          onChange={(e) => setTravelerName(e.target.value)}
                          placeholder="Abdul Raheem Khan"
                          className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2.5 text-sm focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="traveler-phone"
                            className="font-label text-xs font-medium text-light-on-surface"
                          >
                            WhatsApp number
                          </label>
                          <input
                            id="traveler-phone"
                            type="tel"
                            required
                            value={travelerPhone}
                            onChange={(e) => setTravelerPhone(e.target.value)}
                            placeholder="03194790550"
                            className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2.5 text-sm tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="traveler-seats"
                            className="font-label text-xs font-medium text-light-on-surface"
                          >
                            Seats
                          </label>
                          <select
                            id="traveler-seats"
                            value={selectedSeats}
                            onChange={(e) =>
                              setSelectedSeats(Number.parseInt(e.target.value, 10))
                            }
                            className="w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface px-3.5 py-2.5 text-sm tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                          >
                            {Array.from(
                              { length: seatOptionsCount },
                              (_, idx) => idx + 1,
                            ).map((num) => (
                              <option key={num} value={num}>
                                {num} {num === 1 ? 'Traveler' : 'Travelers'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-xs">
                        <span className="font-body text-light-on-surface-variant">
                          Estimated hold total ({selectedSeats}{' '}
                          {selectedSeats === 1 ? 'seat' : 'seats'})
                        </span>
                        <span className="font-mono font-medium text-light-on-surface tabular-nums">
                          PKR {estimatedTotal.toLocaleString('en-PK')}
                        </span>
                      </div>

                      {formError ? (
                        <p
                          role="alert"
                          className="rounded-md bg-light-error-container px-3.5 py-2 text-xs font-medium text-light-on-error-container"
                        >
                          {formError}
                        </p>
                      ) : null}

                      <footer className="pt-1 flex flex-col gap-3">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150"
                        >
                          <span>
                            {seatsLeft > 0
                              ? 'Reserve Your Seat'
                              : 'Join Priority Waitlist'}
                          </span>
                        </button>
                        <p className="font-body text-xs text-light-on-surface-variant text-center text-balance">
                          Free 48-hour seat hold · Pay after itinerary call
                        </p>
                      </footer>
                    </form>
                  )}
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR SERVICES (2x2 BENTO GRID) */}
        <section
          id="services"
          className="py-16 lg:py-20 bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium tracking-wider text-light-primary">
                  OUR SERVICES
                </span>
                <h2 className="font-headline text-[28px] md:text-[44px] leading-tight tracking-[-0.015em] font-semibold text-light-on-surface text-balance">
                  Built for every way you explore
                </h2>
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant max-w-md text-pretty">
                Whether you are joining a fixed-date group or chartering a
                private overland route, Humraah handles logistics end to end.
              </p>
            </div>

            {/* 2x2 Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Service 1: Guided Group Expeditions */}
              <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
                <ImageWithFallback
                  src={ASSETS.groupExpedition}
                  alt="Small group of travelers hiking along an alpine ridge in northern Pakistan"
                  className="w-full h-56 object-cover"
                  fallbackLabel="GUIDED GROUP EXPEDITIONS"
                />
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <header className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-xl font-semibold text-light-on-surface">
                        Guided Group Expeditions
                      </h3>
                      <Mountain
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    </header>
                    <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                      Curated small-group departures across Hunza, Skardu, Fairy
                      Meadows, and Swat. Travel with 10–14 like-minded explorers
                      and an experienced mountain lead.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant">
                      MONTHLY DEPARTURES
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModal('departures')}
                      className="inline-flex items-center gap-1 font-label text-sm font-semibold text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                    >
                      <span>See Upcoming Dates</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Service 2: 4x4 Overland & Fleet Rental */}
              <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
                <ImageWithFallback
                  src={ASSETS.customTransport}
                  alt="4x4 overland expedition SUV overlooking a green mountain valley"
                  className="w-full h-56 object-cover"
                  fallbackLabel="4X4 OVERLAND & FLEET RENTAL"
                />
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <header className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-xl font-semibold text-light-on-surface">
                        4x4 Overland &amp; Fleet Rental
                      </h3>
                      <Car
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    </header>
                    <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                      Mountain-tested Toyota Prados, Land Cruisers, and Grand
                      Cabins paired with veteran local drivers who know
                      high-altitude passes and weather windows.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant">
                      ISLAMABAD · GILGIT · SKARDU
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModal('fleet')}
                      className="inline-flex items-center gap-1 font-label text-sm font-semibold text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                    >
                      <span>Request Fleet</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Service 3: Custom Private & Family Trips */}
              <button
                type="button"
                onClick={() => setActiveModal('custom')}
                className="h-full text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-4 hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent group"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary">
                    <Map className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-xl font-semibold text-light-on-surface">
                    Custom Private &amp; Family Trips
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                    Design your own pace for honeymoons, family holidays, or
                    photography crews. We book hand-picked lodges, domestic
                    flights, and private guides around your calendar.
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4 w-full">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant">
                    TAILORED IN 24 HOURS
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-sm font-semibold text-light-primary group-hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                    <span>Plan Custom Trip</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              {/* Service 4: Corporate & University Retreats */}
              <button
                type="button"
                onClick={() => setActiveModal('corporate')}
                className="h-full text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-4 hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent group"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-xl font-semibold text-light-on-surface">
                    Corporate &amp; University Retreats
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                    Turnkey offsites and student expeditions for groups of 15 to
                    60. Dedicated coaches, bonfire setups, safety marshals, and
                    full trip media coverage included.
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4 w-full">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface-variant">
                    GROUPS OF 15–60
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-sm font-semibold text-light-primary group-hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                    <span>Get Group Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: WHY HUMRAAH TRUST STRIP */}
        <section id="why-humraah" className="py-16 bg-light-surface">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRUST_METRICS.map((item) => (
              <div key={item.title} className="flex flex-col gap-2">
                <span className="font-headline text-[44px] leading-[52px] tracking-[-0.015em] font-semibold text-light-primary tabular-nums">
                  {item.stat}
                </span>
                <h3 className="font-title text-lg font-semibold text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-hero-dark text-on-hero-dark border-t border-light-outline-variant/20">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <HumraahLogo className="h-14 w-auto shrink-0" />
              <div className="flex flex-col">
                <span className="font-title text-lg font-semibold text-on-hero-dark">
                  Humraah Travel
                </span>
                <span className="font-mono text-[11px] font-medium tracking-wider text-accent">
                  Not just tours, we create vibes
                </span>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed text-on-hero-dark/75 max-w-sm text-pretty">
              Guided mountain expeditions, 4x4 overland charters, and custom
              itineraries across northern Pakistan.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-[11px] font-medium tracking-wider text-accent">
              EXPLORE
            </span>
            <a
              href="#next-tour"
              className="font-body text-sm text-on-hero-dark/80 hover:text-accent transition-colors duration-150"
            >
              Next Tour Details
            </a>
            <a
              href="#services"
              className="font-body text-sm text-on-hero-dark/80 hover:text-accent transition-colors duration-150"
            >
              Our Services
            </a>
            <a
              href="#reserve-tour"
              className="font-body text-sm text-on-hero-dark/80 hover:text-accent transition-colors duration-150"
            >
              Reserve a Seat
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[11px] font-medium tracking-wider text-accent">
              FCCU DESK
            </span>
            <p className="font-body text-sm text-on-hero-dark/80">
              Mcom200 281156179
            </p>
            <p className="font-mono text-[13px] font-medium text-on-hero-dark tabular-nums">
              +92-319-4790550 · @HumraahTravel
            </p>
          </div>
        </div>
      </footer>

      <ServiceInquiryModal
        kind={activeModal}
        onClose={() => setActiveModal(null)}
        onSelectFeaturedBooking={scrollToBooking}
      />
    </div>
  );
}
