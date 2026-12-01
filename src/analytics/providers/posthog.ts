import type { TrackedEvent } from '../events';
import type { AnalyticsProvider, UserProps } from '../types';

/**
 * Sends events to PostHog over plain HTTPS (its public batch endpoint), with no SDK and no
 * native code. Events wait in a queue and go out together: a short while after the first
 * one, when the queue is full, and when the app goes to the background (flush).
 *
 * Privacy: the only id is the random install id made on first launch. No device or
 * advertising identifier, no player-typed text. PostHog is told not to build person
 * profiles or look up location beyond what it derives from the request itself.
 *
 * Failures are quiet: a batch that could not be sent stays queued (up to `cap`) and is
 * retried on the next send. Nothing here can throw into the game.
 */

export interface PosthogOptions {
  /** Project API key ("phc_..."). Public by design: it can only write events. */
  apiKey: string;
  /** Ingestion host, e.g. https://eu.i.posthog.com */
  host: string;
  /** POSTs a JSON body; resolves true when the server accepted it. */
  send: (url: string, body: string) => Promise<boolean>;
  /** Extra properties on every event (e.g. env: 'store' | 'test', app version). */
  common?: Record<string, string | number | boolean>;
  /** Delay between the first queued event and the send, ms. */
  delayMs?: number;
  /** Send at once when this many events wait. */
  batchSize?: number;
  /** Most events kept while offline; the oldest are dropped beyond it. */
  cap?: number;
  setTimer?: (fn: () => void, ms: number) => unknown;
}

export interface PosthogProvider extends AnalyticsProvider {
  /** Events waiting to be sent. */
  pending(): number;
}

export const POSTHOG_DELAY_MS = 20_000;
export const POSTHOG_BATCH = 40;
export const POSTHOG_CAP = 500;

export function createPosthogProvider(options: PosthogOptions): PosthogProvider {
  const delayMs = options.delayMs ?? POSTHOG_DELAY_MS;
  const batchSize = options.batchSize ?? POSTHOG_BATCH;
  const cap = options.cap ?? POSTHOG_CAP;
  const setTimer = options.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
  const url = `${options.host.replace(/\/+$/, '')}/batch/`;

  let queue: TrackedEvent[] = [];
  let props: UserProps = {};
  let sending = false;
  let timerSet = false;

  function body(events: readonly TrackedEvent[], id: string): string {
    return JSON.stringify({
      api_key: options.apiKey,
      batch: events.map((e) => ({
        event: e.name,
        distinct_id: id,
        timestamp: new Date(e.t).toISOString(),
        properties: {
          ...e.params,
          session: e.s,
          build: props.build,
          theme: props.theme,
          locale: props.locale,
          platform: props.platform,
          ...options.common,
          $process_person_profile: false,
          $lib: 'benchmaxxing-http',
        },
      })),
    });
  }

  async function sendNow(): Promise<void> {
    const id = props.installId;
    if (sending || queue.length === 0 || !id) return;
    sending = true;
    const batch = queue.slice(0, batchSize);
    let ok = false;
    try {
      ok = await options.send(url, body(batch, id));
    } catch {
      ok = false;
    }
    sending = false;
    if (ok) {
      // Drop exactly what was sent: new events may have arrived, and the cap may have trimmed the front.
      const sent = new Set(batch);
      queue = queue.filter((e) => !sent.has(e));
      if (queue.length >= batchSize) void sendNow();
      else if (queue.length > 0) schedule();
    }
  }

  function schedule(): void {
    if (timerSet) return;
    timerSet = true;
    setTimer(() => {
      timerSet = false;
      void sendNow();
    }, delayMs);
  }

  return {
    name: 'posthog',
    track(event) {
      queue.push(event);
      if (queue.length > cap) queue.splice(0, queue.length - cap);
      if (queue.length >= batchSize) void sendNow();
      else schedule();
    },
    setUserProps(next) {
      props = { ...props, ...next };
      if (props.installId && queue.length > 0) schedule();
    },
    flush() {
      return sendNow();
    },
    pending: () => queue.length,
  };
}
