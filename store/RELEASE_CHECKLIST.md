# NOVA HR Lite Release Checklist

Use this checklist after the production dashboard/API is deployed and before store submission.

## Release Identity

- App name: NOVA HR Lite
- Android package ID: `com.novahrlite.mobile`
- iOS bundle ID: `com.novahrlite.mobile`
- Mobile version: `1.0.0`
- Android versionCode: `1`
- iOS buildNumber: `1`
- EAS project: `@adhamelsewedy92/nova-hr-lite`
- EAS project ID: `5bf343b9-ea96-4b3c-969d-85668c3b8081`

## Production Environment

- `DATABASE_URL` points to the production PostgreSQL database.
- `JWT_SECRET` is a long random production secret.
- `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD` is set only until an invite/reset-password flow replaces it.
- `NEXT_PUBLIC_APP_NAME` is `NOVA HR Lite`.
- `NEXT_PUBLIC_API_URL` points to the production HTTPS API origin if the dashboard needs an explicit API origin.
- `EXPO_PUBLIC_API_URL` points to the production HTTPS API origin before EAS builds.
- `NOVA_HR_DASHBOARD_URL` points to the production dashboard for Windows desktop builds.
- `.env`, service account files, signing files, and provisioning files are not committed.

## Web Dashboard

- Run `npx.cmd prisma migrate deploy` against production before traffic.
- Run `npm.cmd run build -w apps/dashboard`.
- Confirm `/login` works with a real admin account.
- Confirm `/api/auth/login`, `/api/auth/me`, `/api/dashboard/analytics`, and mobile employee endpoints are reachable over HTTPS.
- Confirm the production database is backed up and monitored.
- Confirm uploads/document storage is configured before enabling real attachment workflows.

## Android

- Confirm Google Play app is created with package `com.novahrlite.mobile`.
- Confirm Play App Signing settings are accepted.
- Configure EAS credentials or let EAS create/manage them.
- Build preview APK: `eas.cmd build -p android --profile preview`.
- Install APK on a real Android phone and test login, attendance, leave, payslips, announcements, tasks, language switching, and logout.
- Build production AAB: `eas.cmd build -p android --profile production`.
- Upload AAB to internal testing first.
- Complete Data safety, app content, target audience, privacy policy URL, support email, and screenshots.

## iOS

- Confirm Apple Developer Program membership is active.
- Confirm App Store Connect app is created with bundle ID `com.novahrlite.mobile`.
- Configure EAS credentials or let EAS create/manage them.
- Build production iOS app: `eas.cmd build -p ios --profile production`.
- Test on a real iPhone through TestFlight.
- Complete privacy nutrition labels, age rating, support URL, privacy policy URL, screenshots, and review notes.

## Store Listing Assets

- App icon from `apps/mobile/assets/icon.png`.
- Google Play feature graphic, 1024 x 500.
- Android phone screenshots, recommended 6-8.
- iPhone screenshots for required App Store sizes.
- Final public privacy policy URL.
- Support email and website URL.
- Private reviewer account credentials using demo or staging data only.

## Windows Desktop

- The desktop app is an optional Electron wrapper around the hosted dashboard.
- Set `NOVA_HR_DASHBOARD_URL` to the production HTTPS dashboard URL before packaging.
- Run `npm.cmd run desktop:pack` for unpacked verification.
- Run `npm.cmd run desktop:build` for installer and portable EXE output in `release/windows`.
- Confirm the desktop app does not point to localhost in packaged builds.

## Final Validation

- `npm.cmd install`
- `npm.cmd run typecheck`
- `npm.cmd run lint`
- `npm.cmd test`
- `npx.cmd prisma validate`
- `npx.cmd prisma generate`
- `npm.cmd run build -w apps/dashboard`
- `npm.cmd run export:android -w apps/mobile`
- `npm.cmd run export:ios -w apps/mobile`
- `eas.cmd config --platform android --profile preview --non-interactive`
- `eas.cmd config --platform android --profile production --non-interactive`
- `eas.cmd config --platform ios --profile production --non-interactive`

## Submission Hold Points

- Do not submit if `EXPO_PUBLIC_API_URL` is blank, local, or a placeholder.
- Do not submit if the dashboard/API is not deployed over HTTPS.
- Do not submit if store privacy policy and data safety answers are incomplete.
- Do not submit if Google Play or Apple signing credentials are not confirmed.
- Do not seed real production with public demo accounts unless intentionally running a demo tenant.
