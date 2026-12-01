import { Platform } from 'react-native';

/**
 * AdMob ids. The app ids also sit in app.json (the library's config plugin writes them into
 * the native project); the rewarded unit ids are used here. Ids are not secrets: they ship
 * inside every app that shows ads.
 *
 * Live ads are served by every release build (an Xcode archive or `eas build --profile
 * production`). Test ads (Google's public sample units) are served in development, and in a
 * release build made with EXPO_PUBLIC_ADS_TEST=1 (the preview and testflight profiles in
 * eas.json), so a tester's build can be tapped freely. Tapping live ads in your own app can
 * get an AdMob account suspended: register your own phone as a test device in AdMob.
 */
export const ADMOB_IDS = {
  ios: { rewarded: 'ca-app-pub-2761229802602660/2249871659' },
  /** Not created yet: still Google's sample unit. */
  android: { rewarded: 'ca-app-pub-3940256099942544/5224354917' },
} as const;

/** Google's sample units (test ads only). */
export const SAMPLE_UNITS = {
  ios: { rewarded: 'ca-app-pub-3940256099942544/1712485313' },
  android: { rewarded: 'ca-app-pub-3940256099942544/5224354917' },
} as const;

/** Google's sample publisher id: anything under it is a test ad. */
export const SAMPLE_PUBLISHER = 'ca-app-pub-3940256099942544';

/** True in a release build, unless it was built as a test build (EXPO_PUBLIC_ADS_TEST=1). */
export function liveAds(): boolean {
  return !__DEV__ && process.env.EXPO_PUBLIC_ADS_TEST !== '1';
}

export function rewardedUnitId(os: string = Platform.OS, live: boolean = liveAds()): string {
  const key = os === 'android' ? 'android' : 'ios';
  return (live ? ADMOB_IDS : SAMPLE_UNITS)[key].rewarded;
}

/** True when this build shows test ads only. */
export function usingSampleIds(): boolean {
  return rewardedUnitId().startsWith(SAMPLE_PUBLISHER);
}
