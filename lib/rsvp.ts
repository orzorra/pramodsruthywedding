export type RsvpEvent = "Reception" | "Kal Hai Shaadi" | "Both";

export interface RsvpPayload {
  name: string;
  event: RsvpEvent;
  guests: number;
  attending: boolean;
  submittedAt: string;
}

const STORAGE_KEY = "pramod_sruthy_rsvps";

/**
 * Persist an RSVP response through a single entry point.
 * Replace the localStorage fallback below with a Supabase insert when ready:
 *   const { error } = await supabase.from("rsvps").insert(payload);
 *   if (error) throw error;
 */
export async function saveRsvp(payload: RsvpPayload): Promise<void> {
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
