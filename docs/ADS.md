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

**Every release build serves live ads**: an archive made in Xcode, or `eas build --profile production`. Test ads (labelled "Test Ad") are served in development and in builds made with `EXPO_PUBLIC_ADS_TEST=1`, which the `preview` and `testflight` profiles in `eas.json` set. The owner's own phone should be registered as a test device in AdMob (Settings, Test devices), so that even a live build shows it test ads: AdMob suspends accounts for tapping your own live ads.

Changing an app id needs a new native build; a unit id can go out as an update.

## Dependencies added (and why)

- `react-native-google-mobile-ads` 17.4.0: the AdMob SDK wrapper; there is no way to show AdMob ads without native code.
- `expo-tracking-transparency`: Apple requires its permission prompt before an app uses the advertising identifier.

Both are native: they need an EAS build and do nothing in Expo Go.

## Privacy choices

Players who were asked for consent (Europe, the UK) get an "Ad privacy choices" row in the Garage settings and the run menu, which reopens Google's form (`PrivacyRow.tsx`, `privacyOptions.ts`). Nobody else sees the row. A consent message must be created and published in AdMob (Privacy & messaging) for any of this to appear.

## Not done yet

- The full SKAdNetwork id list from Google (only Google's own id is set).
- `app-ads.txt`, which needs a developer website.
- Turkish text for the tracking prompt.
- None of this has run on a phone: it needs the first EAS build.
