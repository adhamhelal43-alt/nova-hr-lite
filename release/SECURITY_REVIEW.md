# NOVA HR Lite Security Review

Date: 2026-07-04

## Reviewed

- JWT auth and HTTP-only dashboard cookie.
- Dashboard route protection.
- Page-level dashboard RBAC.
- API route RBAC.
- Bcrypt password validation.
- Zod validators on important create/update endpoints.
- Environment templates.
- Mobile build-time API URL handling.
- Desktop production dashboard URL handling.

## Findings And Status

- No hardcoded production secrets were found.
- No old reference-brand package identifiers or copied brand names were found.
- Preview/production EAS builds reject missing or localhost `EXPO_PUBLIC_API_URL`.
- Packaged desktop app refuses localhost and shows a friendly setup page when `NOVA_HR_DASHBOARD_URL` is missing.
- `npm audit --omit=dev` reports moderate transitive Next.js/Expo framework advisories with no available npm fix.
- Full `npm audit --audit-level=high` reports one high Electron advisory group in the optional desktop build dependency. npm reports no available fix for the pinned Electron line, so desktop distribution should be treated as optional and reviewed again before broad rollout.

## Required Before Public Production

- Provision hosted PostgreSQL for production, set `DATABASE_URL`, and run `npx.cmd prisma migrate deploy`.
- Rotate all demo credentials and secrets.
- Remove demo seed users from real customer tenants unless intentionally used for an internal pilot.
- Configure HTTPS-only production URLs.
- Complete Google Play Data Safety and Apple App Privacy forms.
