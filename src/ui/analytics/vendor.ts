/**
 * The analytics service the app reports to. Empty key = nothing is sent (the layer stays
 * local, as before). The key is a PostHog *project* key: public by design, it can only
 * write events, so it lives in the code like the AdMob ids do.
 */
export const POSTHOG_KEY: string = 'phc_tjM3QkmvZA4kQKGiap2DP6JHRNqbvDfk49K3LxYGHBZN';
/** EU ingestion (data stays in the EU). Use https://us.i.posthog.com for a US project. */
export const POSTHOG_HOST = 'https://eu.i.posthog.com';

/** POSTs JSON; true when the server answered 2xx. Never throws. */
export async function postJson(url: string, body: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    return res.ok;
  } catch {
    return false;
  }
}
