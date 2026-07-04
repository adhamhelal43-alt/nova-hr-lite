# NOVA HR Lite QA Checklist

Date: 2026-07-04
Release candidate: `1.0.0`

## Automated Validation

- [x] `npm.cmd install`
- [x] `npm.cmd run lint`
- [x] `npm.cmd run typecheck`
- [x] `npm.cmd test`
- [x] `npm.cmd run build -w apps/dashboard`
- [x] `npm.cmd run prisma:generate`
- [x] `npx.cmd prisma validate`
- [ ] `npx.cmd expo-doctor`
- [x] `npx.cmd expo export --platform android`
- [x] `npx.cmd expo export --platform ios`
- [x] `npm.cmd run desktop:pack` optional.
- [x] `npm.cmd run desktop:build` optional.

Latest automated pass: 2026-07-03 after final dependency and release configuration changes.

Additional checks:

- [x] Branding scan found no old reference-brand strings or package identifiers in the repo.
- [x] Dashboard auth smoke passed: HR admin login, protected dashboard access, logout, and 401 after logout.
- [x] Prisma schema-to-schema diff returned no difference.
- [x] `npm.cmd run db:push` passed against local PostgreSQL.
- [x] `npm.cmd run db:seed` passed against local PostgreSQL.
- [x] `npm.cmd run db:setup:local` passed against local PostgreSQL.
- [x] Migration SQL BOM/invisible byte scan passed.
- [ ] `npx.cmd expo-doctor` optional remote health check.
- [x] Production dependency audit reviewed: runtime audit has moderate transitive advisories with no npm-provided fix; full audit also flags optional Electron desktop advisories.
- [x] Windows desktop pack output succeeded.
- [x] Windows desktop build output succeeded for setup and portable EXE artifacts.
- [x] Android APK EAS config check passed; build requires production `EXPO_PUBLIC_API_URL`.
- [x] Android AAB EAS config check passed; build requires production `EXPO_PUBLIC_API_URL`.
- [x] iOS EAS production config check passed; build requires Apple Developer credentials and production `EXPO_PUBLIC_API_URL`.
- [ ] Store submit: requires Google Play and Apple App Store Connect credentials.

## Mobile QA

- [ ] Android app starts from a clean install.
- [ ] iOS app starts from a clean install.
- [ ] Login succeeds with a valid test account.
- [ ] Logout clears the session and returns to login.
- [ ] Direct links to protected screens redirect to login when signed out.
- [ ] Home tab renders dashboard, quick actions, leave balance, and announcements.
- [ ] Requests tab creates, filters, and shows empty states.
- [ ] Attendance tab checks in, checks out, handles location permission, and handles camera permission.
- [ ] Profile tab shows employee details and links to directory, documents, payslips, tasks, and notifications.
- [ ] English/Arabic switch persists.
- [ ] Arabic RTL behavior is checked after app restart.
- [ ] Dark/light mode persists.
- [ ] NOVA HR Lite branding appears consistently.

## Dashboard QA

- [ ] Login works with super admin, HR admin, manager, and employee test users.
- [ ] Logout clears the HTTP-only cookie.
- [ ] `/dashboard` redirects to `/login` when signed out.
- [ ] Employee users cannot open admin dashboard sections.
- [ ] Manager users can access manager-level sections only.
- [ ] HR admin and super admin users can access all admin sections.
- [ ] Employees page supports search/filter/add/disable local flow.
- [ ] Departments page renders manager assignments and empty state.
- [ ] Attendance page renders filters, records, and empty state.
- [ ] Leave page renders balances, approvals, rejections, and empty state.
- [ ] Payroll page renders payslips, PDF action, and empty state.
- [ ] Announcements page renders publish form, cards, and empty state.
- [ ] Tasks page renders assignment form, task cards, and empty state.
- [ ] Settings page renders company profile, policy fields, language, and logout.
- [ ] Mobile-width dashboard navigation scrolls without overlap.

## API QA

- [ ] `POST /api/auth/login` accepts test credentials and rejects invalid credentials.
- [ ] `GET /api/auth/me` requires a valid token.
- [ ] Protected routes return `401` without auth.
- [ ] Restricted routes return `403` for lower roles.
- [ ] Important create/update routes reject invalid payloads through Zod.
- [ ] Attendance check-in and check-out work with valid employee IDs.
- [ ] Leave approve and reject actions update status.
- [ ] Notification mark-read only updates the current user's notification.

## Database QA

- [x] `npx.cmd prisma validate` passes.
- [ ] Migration diff shows schema and migration are aligned against a running PostgreSQL shadow database.
- [ ] Seed script runs against a local PostgreSQL database.
- [ ] Seeded test users can authenticate.
- [ ] Required relations exist for users, employees, departments, leave types, leave balances, payslips, tasks, announcements, notifications, and audit logs.

## Manual Release Gates

- [ ] Production database selected and backed up.
- [ ] Production secrets stored in Vercel and EAS, not committed.
- [ ] `EXPO_PUBLIC_API_URL` points to deployed production API/backend.
- [ ] `NOVA_HR_DASHBOARD_URL` points to deployed dashboard before Windows packaging.
- [ ] Android Play Console listing reviewed.
- [ ] iOS App Store Connect listing reviewed.
- [ ] Privacy policy URL is ready.
- [ ] Support email is monitored.
- [ ] Production PostgreSQL deployment, backups, and tenant data policy are approved.
