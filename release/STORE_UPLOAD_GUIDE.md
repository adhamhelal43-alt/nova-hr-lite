# NOVA HR Lite Store Upload Guide

## Android Google Play

Required accounts and credentials:

- Google Play Developer account.
- App created in Google Play Console.
- Package name: `com.novahrlite.mobile`.
- Service account JSON with release permissions.
- Internal testing track configured.
- Privacy policy URL.
- Store listing, screenshots, app icon, feature graphic, category, contact email, and data safety form.

Build:

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p android --profile production
```

Submit latest build:

```powershell
cd apps/mobile
eas.cmd submit -p android --profile production
```

Recommended first upload target: internal testing.

## iOS App Store Connect

Required accounts and credentials:

- Apple Developer Program account.
- App Store Connect app created.
- Bundle ID: `com.novahrlite.mobile`.
- Certificates and provisioning profiles managed by EAS or Apple Developer portal.
- App privacy details.
- Age rating, category, support URL, marketing URL, screenshots, and review notes.

Build:

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p ios --profile production
```

Submit latest build:

```powershell
cd apps/mobile
eas.cmd submit -p ios --profile production
```

## Upload Blockers

Store upload cannot be completed from this repository alone without:

- Google Play service account JSON or authenticated Play Console access.
- Apple Developer/App Store Connect access.
- Final production dashboard/API URL.
- Final privacy policy URL.
- Final support email and website URL.
