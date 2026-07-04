# NOVA HR Lite Release Notes

Release candidate: `1.0.0`
Date: 2026-07-04

## Summary

NOVA HR Lite is ready for release-candidate validation across mobile, dashboard, API, and database setup. The monorepo includes an Expo mobile app, a Next.js dashboard/API, shared domain types and validators, Prisma/PostgreSQL data access, migration and seed data, release documentation, desktop artifacts, and store-listing draft copy.

## Included Surfaces

- Mobile app for iOS and Android.
- Web dashboard for HR operations.
- Shared TypeScript types, constants, validators, and data fixtures.
- REST API route handlers with JWT authentication and RBAC.
- PostgreSQL Prisma schema, migration, seed script, and Prisma-backed repository layer.
- EAS-linked mobile configuration for Android APK, Android AAB, and iOS App Store profiles.
- Vercel-ready dashboard guidance.
- Electron Windows desktop wrapper for the hosted dashboard, with setup and portable EXE output.

## Hardening Completed

- Added mobile protected-route guarding for direct links to protected screens.
- Persisted mobile language and theme preferences.
- Repaired Arabic translation constants and kept RTL direction metadata.
- Added page-level dashboard RBAC checks and role-aware navigation.
- Added stricter attendance check-out validation.
- Added reject-specific leave validation.
- Split dashboard auth cookie name into a lightweight module for route guards.
- Reworded release copy so the product UI reads as NOVA HR Lite, not a demo.
- Added useful empty states for dashboard data tables and panels.
- Expanded `.env.example`, README, and release documentation.
- Added EAS profiles for preview APK, production Android AAB, and production iOS builds.
- Linked the EAS project and verified Android preview, Android production, and iOS production profiles.
- Added production API URL guardrails for Expo builds.
- Added Windows desktop wrapper outputting to `release/windows`.
- Built Windows desktop setup and portable EXE artifacts.
- Completed Prisma-backed dashboard/API repository wiring and validated it against local PostgreSQL.
- Added `/api/health` for production smoke checks against Prisma/PostgreSQL.
- Added production `Secure` cookie handling for dashboard auth cookies.

## Known Production Note

Prisma/PostgreSQL is the primary backend. The existing demo/mock arrays remain only as a development fallback when Prisma/database is unavailable and are disabled by default in production mode unless explicitly allowed.

Store upload and EAS cloud builds require the final production HTTPS dashboard/API URL plus external store credentials. They were prepared and profile-checked but not started or submitted from this workspace.

## Dependency Audit Note

`npm audit --omit=dev` reports moderate transitive advisories through Next.js and Expo/React Native packages with no npm-provided fix. Full `npm audit --audit-level=high` also reports one high Electron advisory group for the optional desktop build dependency. Track upstream patched releases and retest when compatible versions are available.

## Release Decision

Proceed to deploy the dashboard/API to a hosted HTTPS PostgreSQL-backed environment, then run EAS preview and production builds. Promote to store submission only after manual device QA, store metadata, privacy policy URL, and platform credentials are ready.
