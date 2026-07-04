# NOVA HR Lite Production Readiness Report

Date: 2026-07-04

## Ready

- Expo mobile config has production identifiers, version, permissions, icons, and splash assets.
- EAS project is linked as `@adhamelsewedy92/nova-hr-lite`.
- EAS profiles resolve successfully for preview Android APK, production Android AAB, and production iOS builds.
- Mobile production builds require a deployed `EXPO_PUBLIC_API_URL`.
- Dashboard builds cleanly with Next.js.
- Dashboard routes and API routes are protected.
- Production health endpoint is available at `/api/health` and checks direct Prisma connectivity.
- Dashboard navigation is role-aware.
- Prisma/PostgreSQL is the primary backend for dashboard pages, REST API routes, seed-backed entities, attendance, leave approvals, payroll reads, announcements, tasks, notifications, and analytics.
- Prisma schema validates and Prisma Client generation passes.
- Release documentation covers builds, uploads, environment setup, and QA.
- Electron desktop wrapper builds successfully for Windows.
- Windows desktop artifacts are available at `release/windows/NOVA-HR-Lite-Setup-1.0.0-x64.exe`, `release/windows/NOVA-HR-Lite-Portable-1.0.0-x64.exe`, and `release/windows/win-unpacked/NOVA HR Lite.exe`.

## Manual Release Inputs Needed

- Deployed dashboard/API URL.
- Hosted PostgreSQL connection string.
- Production `JWT_SECRET`.
- Production `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD` until invite/reset-password replaces direct default password creation.
- Google Play Developer account and service account JSON.
- Apple Developer Program account and App Store Connect app.
- Privacy policy URL.
- Support email and website URL.
- Final app screenshots.
- Final `EXPO_PUBLIC_API_URL` stored in EAS or supplied before each EAS build.

## Known Limitations

- Local seed and migration execution require PostgreSQL to be running.
- Android and iOS EAS cloud builds are configured and ready, but were not started because the final production HTTPS dashboard/API URL and store credentials are still pending.
- Store upload cannot be completed without platform credentials and completed store metadata.
- Desktop distribution is optional. Full npm audit reports a high Electron advisory group with no npm-provided fix for the pinned Electron line, so review the desktop wrapper again before broad public desktop rollout.
