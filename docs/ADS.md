# Ads (AdMob)

Rewarded ads only, always opt-in: the player presses a button that states the reward. What each ad pays, its cooldown and daily cap are Garage content (docs/GARAGE.md, "Offers"); this layer only shows the ad and reports whether the reward was earned.

## What runs where

| Build | Ad source |
| --- | --- |
| Browser (and the itch.io demo), Expo Go, Jest | the built-in test ad (`mockProvider.ts`, a 5-second countdown) |
| A development or store build (EAS) | AdMob (`admobProvider.ts`), started by `installAds()` in `app/_layout.tsx` |

A store build never shows the built-in test ad. If AdMob cannot start, the ad buttons are unavailable (`noAdsProvider`).

Start-up order in a real build (`src/ui/ads/installAds.ts`): Apple's tracking prompt (iOS) → Google's consent form where the law asks for one (`AdsConsent.gatherConsent`) → `mobileAds().initialize()` → the first rewarded ad loads. One ad is kept loaded and shared by all placements; after it closes or fails the next is requested, with retries at 5, 15, 30 and 60 seconds.

## Ids

| What | Where | Value |
| --- | --- | --- |
| iOS app id | `app.json` → plugins → `react-native-google-mobile-ads` → `iosAppId` | `ca-app-pub-2761229802602660~8787359842` |
| iOS rewarded unit (`rewarded_ios`) | `src/ui/ads/admobIds.ts` | `ca-app-pub-2761229802602660/2249871659` |
| Android app id and rewarded unit | same two places | still Google's samples: not created in AdMob yet |

**Live ads are served only by a store build.** The production profile in `eas.json` sets `EXPO_PUBLIC_ADS_LIVE=1`; development and preview builds use Google's sample units and show test ads (labelled "Test Ad"), so nobody can tap a live ad by accident. AdMob suspends accounts for tapping your own live ads. An over-the-air update for the production channel must be published with the same variable set, or it would switch store players to test ads.

For TestFlight, build with the `testflight` profile (`eas build --profile testflight --platform ios`): a store-signed build that still shows test ads, so the owner and testers can tap freely. The build sent for App Store review is `--profile production`.

Changing an app id needs a new native build; a unit id can go out as an update.

## Dependencies added (and why)

- `react-native-google-mobile-ads` 17.4.0: the AdMob SDK wrapper; there is no way to show AdMob ads without native code.
- `expo-tracking-transparency`: Apple requires its permission prompt before an app uses the advertising identifier.

Both are native: they need an EAS build and do nothing in Expo Go.

## Not done yet

- A "privacy options" entry in settings for players in Europe (Google's consent rules ask for a way to change the choice later).
- The full SKAdNetwork id list from Google (only Google's own id is set).
- `app-ads.txt`, which needs a developer website.
- Turkish text for the tracking prompt.
- None of this has run on a phone: it needs the first EAS build.
