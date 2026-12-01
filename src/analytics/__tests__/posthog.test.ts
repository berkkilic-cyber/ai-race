import type { TrackedEvent } from '../events';
import { createPosthogProvider } from '../providers/posthog';

const ev = (name: string, t: number, params: Record<string, string | number | boolean> = {}): TrackedEvent => ({ name, params, t, s: 2 }) as unknown as TrackedEvent;

function setup(result: boolean | (() => boolean) = true) {
  const sent: { url: string; body: { api_key: string; batch: { event: string; distinct_id: string; timestamp: string; properties: Record<string, unknown> }[] } }[] = [];
  const timers: (() => void)[] = [];
  const p = createPosthogProvider({
    apiKey: 'phc_test',
    host: 'https://eu.i.posthog.com/',
    send: async (url, body) => {
      sent.push({ url, body: JSON.parse(body) });
      return typeof result === 'function' ? result() : result;
    },
    common: { env: 'test' },
    batchSize: 3,
    cap: 5,
    setTimer: (fn) => timers.push(fn),
  });
  return { p, sent, timers };
}
const settle = () => new Promise((r) => setImmediate(r));

describe('PostHog provider', () => {
  it('waits for the install id, then sends one batch with the event fields', async () => {
    const { p, sent, timers } = setup();
    p.track(ev('app_open', 1_700_000_000_000));
    await p.flush();
    expect(sent).toHaveLength(0);
    p.setUserProps({ installId: 'abc', build: 'b1', platform: 'ios', locale: 'en-GB', theme: 'ai-lab' });
    p.track(ev('run_start', 1_700_000_001_000, { founder: 'hustler' }));
    expect(timers.length).toBeGreaterThan(0);
    timers[0]!();
    await settle();
    expect(sent).toHaveLength(1);
    expect(sent[0]!.url).toBe('https://eu.i.posthog.com/batch/');
    expect(sent[0]!.body.api_key).toBe('phc_test');
    expect(sent[0]!.body.batch.map((b) => b.event)).toEqual(['app_open', 'run_start']);
    const b = sent[0]!.body.batch[1]!;
    expect(b.distinct_id).toBe('abc');
    expect(b.timestamp).toBe(new Date(1_700_000_001_000).toISOString());
    expect(b.properties).toMatchObject({ founder: 'hustler', session: 2, build: 'b1', platform: 'ios', env: 'test', $process_person_profile: false });
    expect(p.pending()).toBe(0);
  });

  it('sends at once when the batch is full and keeps going while more wait', async () => {
    const { p, sent } = setup();
    p.setUserProps({ installId: 'abc' });
    for (let i = 0; i < 7; i++) p.track(ev(`e${i}`, i));
    await settle();
    await settle();
    expect(sent[0]!.body.batch).toHaveLength(3);
    expect(sent.length).toBeGreaterThanOrEqual(1);
  });

  it('keeps events when a send fails and retries them on the next flush', async () => {
    let ok = false;
    const { p, sent } = setup(() => ok);
    p.setUserProps({ installId: 'abc' });
    p.track(ev('a', 1));
    await p.flush();
    expect(sent).toHaveLength(1);
    expect(p.pending()).toBe(1);
    ok = true;
    await p.flush();
    expect(sent).toHaveLength(2);
    expect(sent[1]!.body.batch.map((b) => b.event)).toEqual(['a']);
    expect(p.pending()).toBe(0);
  });

  it('drops the oldest events beyond the cap while nothing can be sent', async () => {
    const { p } = setup(false);
    for (let i = 0; i < 9; i++) p.track(ev(`e${i}`, i));
    expect(p.pending()).toBe(5);
  });

  it('never throws when the sender throws', async () => {
    const p = createPosthogProvider({ apiKey: 'k', host: 'https://h', send: () => Promise.reject(new Error('offline')), setTimer: () => 0 });
    p.setUserProps({ installId: 'abc' });
    p.track(ev('a', 1));
    await expect(p.flush()).resolves.toBeUndefined();
    expect(p.pending()).toBe(1);
  });
});
