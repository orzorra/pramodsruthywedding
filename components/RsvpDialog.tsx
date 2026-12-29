"use client";

import { useEffect, useRef, useState } from "react";
import { saveRsvp, type RsvpEvent } from "@/lib/rsvp";

interface RsvpDialogProps {
  open: boolean;
  initialEvent: RsvpEvent;
  onClose: () => void;
}

const EVENT_OPTIONS: RsvpEvent[] = ["Reception", "Kal Hai Shaadi", "Both"];

/** Shared RSVP bottom-sheet dialog with validation, guest stepper, and thank-you state. */
export function RsvpDialog({ open, initialEvent, onClose }: RsvpDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [event, setEvent] = useState<RsvpEvent>(initialEvent);
  const [guests, setGuests] = useState(2);
  const [nameError, setNameError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [open]);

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

  return (
    <dialog
      ref={dialogRef}
      id="rsvp-dialog"
      aria-labelledby="rsvp-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="w-full max-w-[390px] md:max-w-[440px] m-0 mt-auto mx-auto md:my-auto bg-surface text-on-surface border-t md:border border-primary rounded-t-lg md:rounded-md p-gutter-lg md:p-8 shadow-2xl"
    >
      <header className="flex items-center justify-between pb-gutter-md border-b border-outline-variant">
        <h2
          id="rsvp-dialog-title"
          className="font-script text-script-section text-on-surface leading-none"
        >
          Rsvp
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-on-surface border border-outline-variant transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      {summaryText === null ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit(true);
          }}
          className="mt-gutter-lg flex flex-col gap-gutter-md"
          noValidate
        >
          <label className="flex flex-col gap-gutter-xs w-full">
            <span className="font-detail text-detail-caps uppercase text-on-surface">
              Name
            </span>
            <input
              ref={nameInputRef}
              id="rsvp-name"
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
              className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-surface-container text-on-surface font-body text-body-md placeholder:text-on-surface/50 border border-outline-variant rounded-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            {nameError && (
              <span
                role="alert"
                className="font-body text-body-md text-error"
              >
                Please enter your name
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs w-full">
            <span className="font-detail text-detail-caps uppercase text-on-surface">
              Event
            </span>
            <select
              id="rsvp-event"
              name="event"
              value={event}
              onChange={(e) => setEvent(e.target.value as RsvpEvent)}
              className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-surface-container text-on-surface font-body text-body-md border border-outline-variant rounded-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              {EVENT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div
            role="group"
            aria-labelledby="rsvp-guests-label"
            className="flex items-center justify-between w-full gap-gutter-md pt-gutter-xs"
          >
            <span
              id="rsvp-guests-label"
              className="font-detail text-detail-caps uppercase text-on-surface"
            >
              Guest count
            </span>
            <div className="inline-flex items-center border border-outline-variant rounded-sm bg-surface-container">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={guests <= 1}
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-on-surface hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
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
                id="rsvp-guests"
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
                className="w-12 min-h-[44px] text-center bg-transparent text-on-surface font-body text-body-md border-0 focus:ring-0 focus:outline-none tabular-nums"
              />
              <button
                type="button"
                aria-label="Increase guests"
                disabled={guests >= 10}
                onClick={() => setGuests((g) => Math.min(10, g + 1))}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-on-surface hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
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

          <div className="pt-gutter-sm flex flex-col gap-gutter-sm">
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-sm bg-secondary text-on-secondary font-label text-label-lg uppercase rounded-sm border border-secondary transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              <span>I can join</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleSubmit(false)}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-sm bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-state-change ease-state-change hover:bg-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              <span>I will not attend</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="py-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <h3 className="font-script text-script-section text-primary">
            Thank you
          </h3>
          <p className="font-body text-body-md text-on-surface text-pretty max-w-[280px]">
            {summaryText}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-gutter-sm inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-sm bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-state-change ease-state-change hover:bg-champagne"
          >
            <span>Done</span>
          </button>
        </div>
      )}
    </dialog>
  );
}
