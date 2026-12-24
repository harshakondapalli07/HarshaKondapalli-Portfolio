import { RefObject, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
} from 'lucide-react';
import {
  BUDGET_RANGES,
  BudgetRange,
  CALENDAR_WEEKS,
  CONTACT_CHANNELS,
  getInitialAvailableDayIso,
  SERVICES,
  ServiceName,
  TIME_SLOTS,
} from '../data/siteData';
import {
  BookedSlotRecord,
  EMAIL_REGEX,
  FIELD_LIMITS,
  makeSlotId,
  submitEnquiry,
  subscribeBookedSlots,
  TimeSlotLabel,
} from '../lib/enquiryService';

interface ContactSectionProps {
  selectedService: ServiceName;
  onChangeService: (service: ServiceName) => void;
  selectedBudget: BudgetRange;
  onChangeBudget: (budget: BudgetRange) => void;
  projectNotePrefix: string;
  onClearProjectNotePrefix: () => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface ConfirmedSlotSelection {
  dateIso: string;
  dateLabel: string;
  timeSlot: TimeSlotLabel;
  summary: string;
}

interface SubmittedEnquiry {
  enquiryId: string;
  name: string;
  email: string;
  phone: string;
  service: ServiceName;
  budget: BudgetRange;
  description: string;
  callSlot: string | null;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  description?: string;
  submit?: string;
}

export function ContactSection({
  selectedService,
  onChangeService,
  selectedBudget,
  onChangeBudget,
  projectNotePrefix,
  onClearProjectNotePrefix,
  nameInputRef,
}: ContactSectionProps) {
  const [bookedSlots, setBookedSlots] = useState<BookedSlotRecord[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  const [weekIndex, setWeekIndex] = useState(0);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(() =>
    getInitialAvailableDayIso()
  );
  const [selectedSlotFull, setSelectedSlotFull] = useState<TimeSlotLabel>(
    TIME_SLOTS[0].full
  );
  const [confirmedSlot, setConfirmedSlot] =
    useState<ConfirmedSlotSelection | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  // Live subscription to non-PII slot availability
  useEffect(() => {
    const unsubscribe = subscribeBookedSlots(
      (records) => {
        setBookedSlots(records);
        setSlotsLoading(false);
        setSlotsError(null);
      },
      () => {
        setSlotsLoading(false);
        setSlotsError('Unable to refresh live slot availability right now.');
      }
    );
    return unsubscribe;
  }, []);

  const bookedSlotMap = useMemo(() => {
    const map = new Map<string, BookedSlotRecord>();
    for (const slot of bookedSlots) {
      map.set(slot.id, slot);
    }
    return map;
  }, [bookedSlots]);

  // If the confirmed slot becomes booked by someone else while filling the form, clear it with feedback
  useEffect(() => {
    if (!confirmedSlot) return;
    const id = makeSlotId(confirmedSlot.dateIso, confirmedSlot.timeSlot);
    if (bookedSlotMap.has(id)) {
      setConfirmedSlot(null);
      setErrors((prev) => ({
        ...prev,
        submit:
          'That discovery call slot was just reserved. Please pick another open time or submit without a call slot.',
      }));
    }
  }, [bookedSlotMap, confirmedSlot]);

  const currentWeek = CALENDAR_WEEKS[weekIndex];
  const allDays = CALENDAR_WEEKS.flat();
  const activeDayObj =
    allDays.find((d) => d.iso === selectedDayIso) ?? currentWeek[1];

  const activeSlotId = makeSlotId(activeDayObj.iso, selectedSlotFull);
  const isActiveSlotTaken = bookedSlotMap.has(activeSlotId);
  const activeSlotSummary = `${activeDayObj.label} · ${selectedSlotFull}`;

  const effectiveDescription =
    description ||
    (projectNotePrefix
      ? `Interested in a project similar to ${projectNotePrefix}. `
      : '');

  const isDayFullyBooked = (dateIso: string) =>
    TIME_SLOTS.every((slot) => bookedSlotMap.has(makeSlotId(dateIso, slot.full)));

  const handleSelectDay = (dateIso: string) => {
    setSelectedDayIso(dateIso);
    // Auto-select first open slot on the chosen date if current one is taken
    if (bookedSlotMap.has(makeSlotId(dateIso, selectedSlotFull))) {
      const firstOpen = TIME_SLOTS.find(
        (slot) => !bookedSlotMap.has(makeSlotId(dateIso, slot.full))
      );
      if (firstOpen) {
        setSelectedSlotFull(firstOpen.full);
      }
    }
  };

  const handleConfirmSlot = () => {
    if (isActiveSlotTaken) return;
    setConfirmedSlot({
      dateIso: activeDayObj.iso,
      dateLabel: activeDayObj.label,
      timeSlot: selectedSlotFull,
      summary: activeSlotSummary,
    });
    setSubmitted(null);
    setErrors((prev) => ({ ...prev, submit: undefined }));
    nameInputRef.current?.focus();
    const formEl = document.getElementById('enquiry-form-card');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleWeekChange = (direction: -1 | 1) => {
    const nextIdx = weekIndex + direction;
    if (nextIdx < 0 || nextIdx >= CALENDAR_WEEKS.length) return;
    setWeekIndex(nextIdx);
    const firstAvailable = CALENDAR_WEEKS[nextIdx].find(
      (d) => d.available && !isDayFullyBooked(d.iso)
    );
    if (firstAvailable) {
      handleSelectDay(firstAvailable.iso);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < FIELD_LIMITS.nameMin) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length > FIELD_LIMITS.nameMax) {
      nextErrors.name = `Name must be under ${FIELD_LIMITS.nameMax} characters.`;
    }

    const trimmedEmail = email.trim();
    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > FIELD_LIMITS.emailMax) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone) {
      const cleaned = trimmedPhone.replace(/[\s\-()+]/g, '');
      if (!/^\d{7,15}$/.test(cleaned) || trimmedPhone.length > FIELD_LIMITS.phoneMax) {
        nextErrors.phone = 'Enter a valid phone number (7–15 digits).';
      }
    }

    const trimmedDesc = effectiveDescription.trim();
    if (trimmedDesc.length < FIELD_LIMITS.descriptionMin) {
      nextErrors.description = `Share a brief note about your project (at least ${FIELD_LIMITS.descriptionMin} characters).`;
    } else if (trimmedDesc.length > FIELD_LIMITS.descriptionMax) {
      nextErrors.description = `Project description must be under ${FIELD_LIMITS.descriptionMax} characters.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const result = await submitEnquiry({
        name: fullName,
        email,
        phone,
        serviceType: selectedService,
        budget: selectedBudget,
        description: effectiveDescription,
        callDateIso: confirmedSlot?.dateIso,
        callTimeSlot: confirmedSlot?.timeSlot ?? null,
        callLabel: confirmedSlot?.summary ?? null,
      });

      setSubmitted({
        enquiryId: result.enquiryId,
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service: selectedService,
        budget: selectedBudget,
        description: effectiveDescription.trim(),
        callSlot: confirmedSlot?.summary ?? null,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setDescription('');
      setConfirmedSlot(null);
      onClearProjectNotePrefix();
    } catch {
      const slotTakenNow =
        confirmedSlot &&
        bookedSlotMap.has(makeSlotId(confirmedSlot.dateIso, confirmedSlot.timeSlot));
      setErrors({
        submit: slotTakenNow
          ? 'That call slot was just booked by someone else. Please select another slot and submit again.'
          : 'Could not save your enquiry. Please check your connection or reach out directly via WhatsApp or Email below.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppHref = (enquiry: SubmittedEnquiry) => {
    const lines = [
      `Hi Harsha, I'm ${enquiry.name}.`,
      `Ref: ${enquiry.enquiryId}`,
      `Service: ${enquiry.service}`,
      `Budget: ${enquiry.budget}`,
      enquiry.callSlot ? `Preferred Call: ${enquiry.callSlot}` : '',
      `Project: ${enquiry.description}`,
    ].filter(Boolean);
    return `https://wa.me/919030644572?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="contact"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="mb-8 md:mb-12">
        <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
          START A PROJECT · BOOK OR ENQUIRE
        </span>
        <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">
          HAVE AN IDEA? <span className="text-primary">LET&#39;S BUILD IT.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Book a Free Discovery Call Card */}
        <div className="lg:col-span-5 bg-surface-card border border-border-subtle rounded-DEFAULT p-5 md:p-8 flex flex-col justify-between gap-5 md:gap-6">
          <div className="flex flex-col gap-3 md:gap-4">
            <div className="flex items-start justify-between gap-2 md:gap-4">
              <h3 className="font-headline text-headline-md text-on-surface">
                Book a Free Discovery Call
              </h3>
              <span className="font-mono text-mono-xs text-primary shrink-0 pt-1">
                IST (UTC+5:30)
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-muted">
              20-minute video call to map out your requirements, timeline, and budget.
            </p>

            {/* Interactive Calendar */}
            <div className="bg-surface border border-border-subtle rounded-DEFAULT p-3.5 md:p-4 flex flex-col gap-3.5 md:gap-4 mt-1 md:mt-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={weekIndex === 0}
                    onClick={() => handleWeekChange(-1)}
                    aria-label="Previous week"
                    className="w-7 h-7 rounded-sm border border-border-subtle bg-surface-card text-on-surface hover:border-primary disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={weekIndex === CALENDAR_WEEKS.length - 1}
                    onClick={() => handleWeekChange(1)}
                    aria-label="Next week"
                    className="w-7 h-7 rounded-sm border border-border-subtle bg-surface-card text-on-surface hover:border-primary disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <span className="font-title text-title-md text-on-surface ml-1">
                    {currentWeek[0].monthHeading}
                  </span>
                </div>
                <span className="font-mono text-mono-xs text-on-surface-muted shrink-0">
                  20 MIN · MEET
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 md:gap-1.5 text-center font-mono text-mono-xs text-on-surface-muted">
                {currentWeek.map((day) => (
                  <span key={day.weekday}>{day.weekday}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 md:gap-1.5 text-center font-mono text-mono-sm tabular-nums">
                {currentWeek.map((day) => {
                  const fullyBooked = isDayFullyBooked(day.iso);
                  if (!day.available || fullyBooked) {
                    return (
                      <span
                        key={day.iso}
                        aria-disabled="true"
                        title={fullyBooked ? 'All slots reserved' : 'Unavailable'}
                        className="py-2 text-on-surface-muted/40 line-through select-none"
                      >
                        {day.dayNumber}
                      </span>
                    );
                  }
                  const isSelected = selectedDayIso === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${day.label}, available`}
                      onClick={() => handleSelectDay(day.iso)}
                      className={`py-2 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isSelected
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'bg-surface-card border border-border-subtle text-on-surface hover:border-primary'
                      }`}
                    >
                      {day.dayNumber}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-border-subtle flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-on-surface-muted">
                    AVAILABLE SLOTS (IST)
                  </span>
                  {slotsLoading && (
                    <span className="inline-flex items-center gap-1 font-mono text-mono-xs text-on-surface-muted">
                      <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                      Syncing
                    </span>
                  )}
                </div>

                {slotsError && (
                  <p className="font-mono text-mono-xs text-error">{slotsError}</p>
                )}

                <div className="grid grid-cols-3 gap-1.5 md:gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const slotId = makeSlotId(activeDayObj.iso, slot.full);
                    const takenRecord = bookedSlotMap.get(slotId);
                    const isTaken = Boolean(takenRecord);
                    const isActive = !isTaken && selectedSlotFull === slot.full;
                    return (
                      <button
                        key={slot.full}
                        type="button"
                        disabled={isTaken}
                        aria-pressed={isActive}
                        aria-label={
                          isTaken
                            ? `${slot.full} unavailable`
                            : `${slot.full} available`
                        }
                        onClick={() => setSelectedSlotFull(slot.full)}
                        className={`py-2 px-1.5 md:px-2 rounded-sm border font-mono text-mono-xs whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isTaken
                            ? 'bg-surface border-border-subtle text-on-surface-muted/50 cursor-not-allowed line-through'
                            : isActive
                              ? 'bg-surface-card border-primary text-primary'
                              : 'bg-surface-card border-border-subtle text-on-surface hover:border-primary'
                        }`}
                      >
                        {isTaken ? (
                          <span>{takenRecord?.status === 'blocked' ? 'Closed' : 'Booked'}</span>
                        ) : (
                          <>
                            <span className="sm:hidden">{slot.short}</span>
                            <span className="hidden sm:inline">{slot.full}</span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-1 md:pt-2 flex items-center justify-between gap-2 md:gap-4">
            <span
              className="font-mono text-mono-xs text-on-surface-muted tabular-nums"
              role="status"
            >
              {isActiveSlotTaken
                ? `${activeDayObj.label} · Slot reserved`
                : `Selected: ${activeSlotSummary}`}
            </span>
            <button
              type="button"
              disabled={isActiveSlotTaken}
              onClick={handleConfirmSlot}
              className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="sm:hidden">Confirm</span>
              <span className="hidden sm:inline">Confirm Slot</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right: Send a Project Enquiry Form */}
        <div
          id="enquiry-form-card"
          className="lg:col-span-7 bg-surface-card border border-border-subtle rounded-DEFAULT p-5 md:p-8 flex flex-col"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 md:mb-6">
            <h3 className="font-headline text-headline-md text-on-surface">
              Send a Project Enquiry
            </h3>
            {confirmedSlot && !submitted && (
              <div className="inline-flex items-center gap-2 bg-surface border border-primary/60 rounded-sm px-3 py-1.5 font-mono text-mono-xs text-primary">
                <CalendarCheck2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Call: {confirmedSlot.summary}</span>
                <button
                  type="button"
                  onClick={() => setConfirmedSlot(null)}
                  aria-label="Remove selected call slot"
                  className="text-on-surface-muted hover:text-on-surface ml-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-sm"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {submitted ? (
            <div
              role="status"
              className="flex-1 flex flex-col justify-between gap-6 bg-surface border border-primary/50 rounded-DEFAULT p-5 md:p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-primary shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h4 className="font-headline text-headline-md text-on-surface">
                      Enquiry saved, {submitted.name}.
                    </h4>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Your project brief{submitted.callSlot ? ' and discovery call slot are' : ' is'} safely recorded. I will reply within 2 hours (IST) — or message directly below.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border-subtle font-mono text-mono-xs">
                  <div>
                    <dt className="text-on-surface-muted">REFERENCE</dt>
                    <dd className="text-on-surface mt-1 tabular-nums">{submitted.enquiryId}</dd>
                  </div>
                  <div>
                    <dt className="text-on-surface-muted">SERVICE</dt>
                    <dd className="text-on-surface mt-1">{submitted.service}</dd>
                  </div>
                  <div>
                    <dt className="text-on-surface-muted">BUDGET</dt>
                    <dd className="text-on-surface mt-1">{submitted.budget}</dd>
                  </div>
                  {submitted.callSlot ? (
                    <div>
                      <dt className="text-on-surface-muted">RESERVED CALL</dt>
                      <dd className="text-primary mt-1">{submitted.callSlot}</dd>
                    </div>
                  ) : (
                    <div>
                      <dt className="text-on-surface-muted">REPLY TO</dt>
                      <dd className="text-on-surface mt-1 truncate">{submitted.email}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-subtle">
                <a
                  href={buildWhatsAppHref(submitted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-5 py-3 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:harshakondapalli07@gmail.com?subject=${encodeURIComponent(
                    `Project Enquiry (${submitted.enquiryId}): ${submitted.service}`
                  )}&body=${encodeURIComponent(
                    `Ref: ${submitted.enquiryId}\nName: ${submitted.name}\nEmail: ${submitted.email}\nPhone: ${submitted.phone || 'Not provided'}\nBudget: ${submitted.budget}\n${
                      submitted.callSlot ? `Reserved Call: ${submitted.callSlot}\n` : ''
                    }\n${submitted.description}`
                  )}`}
                  className="inline-flex items-center gap-2 bg-surface-card text-on-surface border border-border-subtle hover:border-primary hover:text-primary px-5 py-3 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150"
                >
                  <span>Send Email Copy</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="font-label text-label-lg text-on-surface-muted hover:text-on-surface px-2 py-2 sm:ml-auto transition-colors duration-150"
                >
                  New enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              id="enquiry-form"
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 md:gap-5"
            >
              {errors.submit && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-surface border border-error/70 rounded-DEFAULT p-3.5 font-body text-body-md text-error"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-1" strokeWidth={2} aria-hidden="true" />
                  <span>{errors.submit}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Full Name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.nameMax}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Aarav Mehta"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full bg-surface border rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:ring-1 focus:outline-none transition-colors duration-150 ${
                      errors.name
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-border-subtle focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.name && (
                    <span className="font-mono text-mono-xs text-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.emailMax}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="aarav@startup.in"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full bg-surface border rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:ring-1 focus:outline-none transition-colors duration-150 ${
                      errors.email
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-border-subtle focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.email && (
                    <span className="font-mono text-mono-xs text-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    WhatsApp / Phone{' '}
                    <span className="text-on-surface-muted font-normal">(optional)</span>
                  </span>
                  <input
                    type="tel"
                    maxLength={FIELD_LIMITS.phoneMax}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full bg-surface border rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:ring-1 focus:outline-none transition-colors duration-150 ${
                      errors.phone
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-border-subtle focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.phone && (
                    <span className="font-mono text-mono-xs text-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Service
                  </span>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => onChangeService(e.target.value as ServiceName)}
                    className="w-full bg-surface border border-border-subtle rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Budget
                  </span>
                  <select
                    id="budget-select"
                    value={selectedBudget}
                    onChange={(e) => onChangeBudget(e.target.value as BudgetRange)}
                    className="w-full bg-surface border border-border-subtle rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 md:gap-2">
                <span className="font-label text-label-lg text-on-surface">
                  Project Description
                </span>
                <textarea
                  rows={4}
                  required
                  maxLength={FIELD_LIMITS.descriptionMax}
                  value={effectiveDescription}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (projectNotePrefix) onClearProjectNotePrefix();
                    if (errors.description) {
                      setErrors((prev) => ({ ...prev, description: undefined }));
                    }
                  }}
                  placeholder="Tell me what you're building, key features, and your ideal launch date..."
                  aria-invalid={Boolean(errors.description)}
                  className={`w-full bg-surface border rounded-DEFAULT px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:ring-1 focus:outline-none transition-colors duration-150 ${
                    errors.description
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-border-subtle focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.description && (
                  <span className="font-mono text-mono-xs text-error" role="alert">
                    {errors.description}
                  </span>
                )}
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 md:pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-70 disabled:cursor-not-allowed px-6 py-3.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Start a Conversation</span>
                  )}
                </button>
                <span className="font-mono text-mono-xs text-on-surface-muted">
                  Typical reply within 2 hours (IST)
                </span>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Direct Contact Rows */}
      <div className="mt-6 md:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
        {CONTACT_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={channel.href}
            target={channel.external ? '_blank' : undefined}
            rel={channel.external ? 'noopener noreferrer' : undefined}
            className={`${
              channel.wideOnMobile ? 'col-span-2' : ''
            } bg-surface-card border border-border-subtle hover:border-primary rounded-DEFAULT p-3.5 md:p-4 flex flex-col gap-1 transition-colors duration-150 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
          >
            <span className="font-mono text-mono-xs text-on-surface-muted">
              {channel.mobileLabel ? (
                <>
                  <span className="sm:hidden">{channel.mobileLabel}</span>
                  <span className="hidden sm:inline">{channel.label}</span>
                </>
              ) : (
                channel.label
              )}
            </span>
            <span className="font-label text-label-lg text-on-surface truncate">
              {channel.value}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
