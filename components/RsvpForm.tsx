"use client";

import { useRef, useState } from "react";
import { saveRsvp, type RsvpEvent } from "@/lib/rsvp";

interface RsvpFormProps {
  id?: string;
  title?: string;
  defaultEvent: RsvpEvent;
  variant?: "light" | "dark";
}

const EVENT_OPTIONS: RsvpEvent[] = ["Reception", "Kal Hai Shaadi", "Both"];

/** Inline RSVP card with validation, guest stepper, and thank-you state. */
export function RsvpForm({
  id,
  title,
  defaultEvent,
  variant = "light",
}: RsvpFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [event, setEvent] = useState<RsvpEvent>(defaultEvent);
  const [guests, setGuests] = useState(2);
  const [nameError, setNameError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  const isDark = variant === "dark";

  const labelClass = isDark
    ? "font-detail text-[10px] tracking-[0.2em] uppercase text-champagne/85 text-left"
    : "font-detail text-[10px] tracking-[0.2em] uppercase text-on-surface/80 text-left";

  const inputClass = isDark
    ? "w-full min-h-[44px] px-4 py-2.5 bg-[#1B130E]/85 text-ivory font-body text-[14px] placeholder:text-ivory/45 border border-primary/35 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
    : "w-full min-h-[44px] px-4 py-2.5 bg-ivory text-on-surface font-body text-[14px] placeholder:text-on-surface/45 border border-outline-variant rounded-lg focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none";

  const stepperWrapClass = isDark
    ? "inline-flex items-center border border-primary/35 rounded-lg bg-[#1B130E]/85 text-ivory"
    : "inline-flex items-center border border-outline-variant rounded-lg bg-ivory text-on-surface";

  const cardWrapClass = isDark
    ? "w-full max-w-md mx-auto bg-[#1B130E]/75 backdrop-blur-md border border-primary/35 rounded-2xl p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
    : "w-full max-w-md mx-auto bg-champagne/45 backdrop-blur-sm border border-outline-variant rounded-2xl p-6 sm:p-7";

  async function handleSubmit(attending: boolean) {
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    setNameError(false);
    setSubmitting(true);

    const clampedGuests = Math.min(10, Math.max(1, Number(guests) || 1));

    try {
      await saveRsvp({
        name: trimmed,
        event,
        guests: clampedGuests,
        attending,
        submittedAt: new Date().toISOString(),
      });

      if (attending) {
        setSummaryText(
          `${trimmed}, we have reserved ${clampedGuests} ${
            clampedGuests === 1 ? "seat" : "seats"
          } for ${event}.`
        );
      } else {
        setSummaryText(
          `Thank you for letting us know, ${trimmed}. You will be missed at ${event}.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (summaryText !== null) {
    return (
      <div
        id={id}
        className={`${cardWrapClass} py-8 flex flex-col items-center text-center gap-3`}
      >
        <h3 className="font-script italic font-normal text-[38px] leading-[44px] text-primary">
          Thank you
        </h3>
        <p
          className={`font-body text-[14px] leading-[22px] max-w-sm ${
            isDark ? "text-ivory/90" : "text-on-surface/85"
          }`}
        >
          {summaryText}
        </p>
        <button
          type="button"
          onClick={() => {
            setSummaryText(null);
            setName("");
          }}
          className={`mt-2 inline-flex items-center justify-center min-h-[40px] px-6 py-2 font-label text-[11px] tracking-[0.14em] uppercase rounded-full border transition-colors duration-state-change ease-state-change ${
            isDark
              ? "border-primary/60 text-ivory hover:bg-primary hover:text-on-primary"
              : "border-primary text-on-surface hover:bg-champagne"
          }`}
        >
          Send another response
        </button>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit(true);
      }}
      className={`${cardWrapClass} flex flex-col gap-4`}
      noValidate
    >
      {title && (
        <div className="flex items-center justify-center gap-3 pb-1">
          <span
            className={`flex-1 h-px ${
              isDark ? "bg-primary/35" : "bg-outline-variant"
            }`}
            aria-hidden="true"
          />
          <p
            className={`font-detail text-[10px] tracking-[0.22em] uppercase ${
              isDark ? "text-champagne" : "text-on-surface/80"
            }`}
          >
            {title}
          </p>
          <span
            className={`flex-1 h-px ${
              isDark ? "bg-primary/35" : "bg-outline-variant"
            }`}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="flex flex-col gap-1.5 w-full">
          <span className={labelClass}>Name</span>
          <input
            ref={nameInputRef}
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError && e.target.value.trim()) setNameError(false);
            }}
            aria-invalid={nameError ? "true" : undefined}
            placeholder="Your full name"
            className={inputClass}
          />
          {nameError && (
            <span
              role="alert"
              className={`font-body text-[12px] text-left ${
                isDark ? "text-champagne" : "text-error"
              }`}
            >
              Please enter your name
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1.5 w-full">
          <span className={labelClass}>Event</span>
          <div className="relative">
            <select
              name="event"
              value={event}
              onChange={(e) => setEvent(e.target.value as RsvpEvent)}
              className={`${inputClass} appearance-none pr-9`}
            >
              {EVENT_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  className="bg-surface text-on-surface"
                >
                  {option}
                </option>
              ))}
            </select>
            <svg
              className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                isDark ? "text-champagne/80" : "text-on-surface/70"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </label>
      </div>

      <div
        role="group"
        aria-label="Guest count"
        className="flex items-center justify-between w-full gap-4 pt-0.5"
      >
        <span className={labelClass}>Guest count</span>
        <div className={stepperWrapClass}>
          <button
            type="button"
            aria-label="Decrease guests"
            disabled={guests <= 1}
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
            </svg>
          </button>
          <input
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={10}
            step={1}
            value={guests}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              if (!Number.isNaN(parsed)) {
                setGuests(Math.min(10, Math.max(1, parsed)));
              }
            }}
            aria-label="Guest count"
            className="w-10 min-h-[40px] text-center bg-transparent font-body text-[14px] border-0 focus:ring-0 focus:outline-none tabular-nums"
          />
          <button
            type="button"
            aria-label="Increase guests"
            disabled={guests >= 10}
            onClick={() => setGuests((g) => Math.min(10, g + 1))}
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>

      <div className="pt-1 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 font-label text-[12px] tracking-[0.06em] whitespace-nowrap rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 ${
            isDark
              ? "bg-[#E6C287] text-[#231912] border-[#E6C287] hover:bg-ivory hover:border-ivory font-medium"
              : "bg-deep-mocha text-ivory border-deep-mocha hover:bg-primary hover:text-on-primary hover:border-primary"
          }`}
        >
          <span>Confirm Attendance</span>
          <span aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleSubmit(false)}
          className={`w-full sm:flex-1 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-transparent font-label text-[12px] tracking-[0.06em] whitespace-nowrap rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 ${
            isDark
              ? "text-ivory/90 border-primary/45 hover:bg-ivory/10"
              : "text-on-surface border-primary hover:bg-champagne"
          }`}
        >
          Unable to Attend
        </button>
      </div>
    </form>
  );
}
