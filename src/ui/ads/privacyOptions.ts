import { useSyncExternalStore } from 'react';

/**
 * Whether this player must be offered a way to change their ad consent later (Google asks
 * for it where consent law applies, e.g. the EEA and the UK), and how to open that form.
 * Set by installAds.ts after the consent step; null everywhere else (browser, Expo Go,
 * countries with no consent requirement), and then the settings row is not shown.
 */
type Open = () => Promise<unknown>;

let open: Open | null = null;
const listeners = new Set<() => void>();

export function setPrivacyOptions(next: Open | null): void {
  open = next;
  for (const l of listeners) l();
}

export function getPrivacyOptions(): Open | null {
  return open;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The function that opens the consent form, or null when none is needed. */
export function usePrivacyOptions(): Open | null {
  return useSyncExternalStore(subscribe, getPrivacyOptions, getPrivacyOptions);
}
