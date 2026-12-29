export type RsvpEvent = "Reception" | "Kal Hai Shaadi" | "Both";

export interface RsvpPayload {
  name: string;
  event: RsvpEvent;
  guests: number;
  attending: boolean;
  submittedAt: string;
}

const STORAGE_KEY = "pramod_sruthy_rsvps";
const WEBHOOK_URL = process.env.NEXT_PUBLIC_RSVP_WEBHOOK_URL;

/**
 * Persist an RSVP response through a single entry point.
 * Sends to Google Apps Script when NEXT_PUBLIC_RSVP_WEBHOOK_URL is set,
 * and also stores locally in localStorage as a fallback.
 */
export async function saveRsvp(payload: RsvpPayload): Promise<void> {
  if (WEBHOOK_URL) {
    // Use text/plain to avoid CORS preflight failures on Google Apps Script web apps.
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`RSVP request failed (${res.status})`);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const existing = window.localStorage.getItem(STORAGE_KEY);
      const list: RsvpPayload[] = existing ? JSON.parse(existing) : [];
      list.push(payload);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota or private-browsing errors so the thank-you state still shows.
    }
  }
}
