# NOVA HR Lite

NOVA HR Lite is a full-stack HR Lite monorepo with an Expo mobile app, a Next.js admin dashboard, shared TypeScript domain code, REST API route handlers, JWT authentication, RBAC helpers, Prisma schema, migrations, and seed data.

## Monorepo Structure

- `apps/mobile`: Expo React Native app for iOS and Android.
- `apps/dashboard`: Next.js App Router dashboard and REST API.
- `packages/shared`: shared types, Zod validators, constants, and typed seed data.
- `prisma`: PostgreSQL Prisma schema, migration, and seed script.
- `apps/desktop`: Electron wrapper for the hosted dashboard on Windows.
- `release`: release notes, deployment guide, QA checklist, credentials, environment setup, and store listing draft.
- `store`: store listing, privacy policy draft, and submission checklist.

## Requirements

- Node.js `20.19.0` or newer. Node.js `22 LTS` is recommended.
- npm `10` or newer.
- PostgreSQL `14` or newer for local database validation.
- Expo CLI through `npx expo`.
- EAS CLI for store builds: `npm install -g eas-cli`.
- Expo/EAS account for Android APK/AAB and iOS App Store builds.

## Environment Variables

Copy the template and set local secrets:

```powershell
copy .env.example .env
```

Required:

- `DATABASE_URL`: PostgreSQL connection string used by Prisma.
- `JWT_SECRET`: long random secret used for dashboard JWT signing.

Recommended:

- `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD`: temporary password assigned when HR creates a user directly from the dashboard.

Optional/public:

- `NEXT_PUBLIC_APP_NAME`: browser-visible app name.
- `NEXT_PUBLIC_API_URL`: browser-visible API origin when a deployed API origin is used.
- `EXPO_PUBLIC_API_URL`: Expo mobile API origin compiled into Android/iOS builds.
- `NOVA_HR_DASHBOARD_URL`: hosted dashboard URL loaded by the Windows desktop app.
- `UPLOAD_DIR`: local path reserved for upload adapters.
- `NOVA_HR_DATA_SOURCE`: leave unset for Prisma-first with development mock fallback, set to `prisma` to fail when PostgreSQL is unavailable, or set to `mock` for UI-only demos.
- `NOVA_HR_ALLOW_MOCK_FALLBACK`: keep unset in production; only set to `true` for emergency/demo deployments.

Never commit `.env`, `.env.local`, signing keys, provisioning files, or production secrets.

For EAS cloud builds, set `EXPO_PUBLIC_API_URL` as an EAS environment variable or in the shell before running the build. Preview and production mobile builds must point to a real HTTPS dashboard/API URL.

## Install

```powershell
npm.cmd install
npm.cmd run prisma:generate
```

## Database Setup

Start PostgreSQL with Docker if Docker Desktop is installed:

```powershell
docker run --name nova-hr-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=nova_hr_lite -p 5432:5432 -d postgres:16
```

If Docker is not installed, use a local PostgreSQL service and create a database named `nova_hr_lite`.

Then run the local setup:

```powershell
npm.cmd run db:setup:local
```

Seed data creates the test users below. All seeded users use the same test password.

PowerShell one-off example:

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
npm.cmd run db:push
npm.cmd run db:seed
```

Production deployments should use migrations instead of `db push`:

```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npx.cmd prisma migrate deploy
```

## Data Source Behavior

Dashboard pages and REST API routes use Prisma/PostgreSQL first. During local development only, if PostgreSQL is unavailable and `NOVA_HR_DATA_SOURCE` is not set to `prisma`, the app falls back to the existing demo arrays so the UI can still open. Production defaults to no mock fallback.

## Local Run on Windows

Use separate PowerShell terminals for the dashboard and mobile app.

Database:

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
$env:JWT_SECRET="nova_hr_lite_dev_secret_change_me"
$env:NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD="Password123!"
$env:NEXT_PUBLIC_APP_NAME="NOVA HR Lite"
npm.cmd run db:setup:local
```

Dashboard:

```powershell
npm.cmd run dev:dashboard
```

Mobile:

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="http://YOUR-LAN-IP:3000/api"
npm.cmd run dev
```

For mobile local testing on a physical phone, use the Windows machine's LAN IP. Do not use `localhost`, because that points to the phone itself.

Expo Go and native mobile builds call the API from React Native, not from a browser tab, so browser CORS is not required for normal mobile LAN testing. The phone and computer must be on the same network, and Windows Firewall must allow inbound connections to the dashboard port, usually `3000`.

The helper below prints the safe two-terminal workflow:

```powershell
npm.cmd run dev:all:notes
```

## Test Credentials

Password for all accounts:

```text
Password123!
```

Accounts:

- `super@novahr.test`: super admin.
- Admin login: `hr@novahr.test` / `Password123!` (HR admin).
- `manager@novahr.test`: manager.
- Employee login: `employee1@novahr.test` / `Password123!`.

## Additional Local Commands

Dashboard:

```powershell
npm.cmd run dev:dashboard
```

Mobile:

```powershell
npm.cmd run dev:mobile
```

For a physical phone, `EXPO_PUBLIC_API_URL` must use your computer's LAN IP, not `localhost`.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="http://YOUR-LAN-IP:3000/api"
npm.cmd run dev
```

Expo platform shortcuts:

```powershell
npm.cmd run android -w apps/mobile
npm.cmd run ios -w apps/mobile
```

## Validate

```powershell
npm.cmd install
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build -w apps/dashboard
npm.cmd run prisma:generate
npx.cmd prisma validate
```

Mobile release validation:

```powershell
cd apps/mobile
npx.cmd expo-doctor
npx.cmd expo export --platform android
npx.cmd expo export --platform ios
```

## Mobile App

The Expo app includes:

- Four bottom tabs: Home, Requests, Attendance, Profile.
- Login, logout, forgot password, secure token storage, and optional biometric unlock.
- Protected route guard for deep links and direct protected screen access.
- Attendance check-in/check-out, location capture, optional selfie capture, and history.
- Request creation and status tracking for leave, HR, expense, overtime, WFH, and general requests.
- Leave request detail and pending request cancellation.
- Manager approvals, payslips, announcements, tasks, directory, documents, notifications, and settings.
- English/Arabic language setting with RTL manager support and persisted preference.
- Light/dark theme preference with persisted setting.

Branding is `NOVA HR Lite` throughout the app configuration, visible UI, bundle identifier, and documentation.

## Dashboard

The Next.js dashboard includes:

- Login/logout using JWT in an HTTP-only cookie.
- Protected `/dashboard` routes.
- Page-level RBAC checks aligned with API route permissions.
- Role-aware dashboard navigation.
- Admin surfaces for employees, departments, attendance, leave, payroll, announcements, tasks, and company settings.
- User-friendly empty states for key tables and panels.
- Responsive sidebar on desktop and horizontal navigation on smaller screens.

## Role Permissions

- `EMPLOYEE`: mobile employee workflows, employee API reads, attendance check-in/check-out, request creation, own notifications and payslips.
- `MANAGER`: manager dashboard home, departments read, attendance read, leave approvals/rejections, task creation, employee profile read.
- `HR_ADMIN`: employee management, department management, payroll creation, announcements, settings, and manager permissions.
- `SUPER_ADMIN`: all HR admin permissions.

## API Overview

Auth:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Dashboard:

- `GET /api/dashboard/analytics`

Employees and departments:

- `GET/POST /api/employees`
- `GET/PATCH/DELETE /api/employees/[id]`
- `GET/POST /api/departments`
- `PATCH /api/departments/[id]`

Attendance and leave:

- `GET/POST /api/attendance`
- `POST /api/attendance/check-in`
- `POST /api/attendance/check-out`
- `GET /api/attendance/history`
- `GET/POST /api/leaves`
- `POST /api/leaves/[id]/approve`
- `POST /api/leaves/[id]/reject`

Payroll, announcements, tasks, notifications:

- `GET/POST /api/payslips`
- `GET /api/payslips/[id]`
- `GET/POST /api/announcements`
- `PATCH /api/announcements/[id]`
- `GET/POST /api/tasks`
- `PATCH /api/tasks/[id]`
- `GET /api/notifications`
- `POST /api/notifications/mark-read`

Important create/update endpoints use shared Zod validators from `packages/shared/validators/hr.ts`.

## Vercel Dashboard Deployment

1. Create a Vercel project from this repository.
2. Set the Vercel project root to `apps/dashboard`.
3. Add environment variables in Vercel:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD`
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_API_URL`
   - `UPLOAD_DIR` if local upload storage is used
4. Configure build settings:
   - Install command: `npm install`
   - Build command: `npm run build -w apps/dashboard`
   - Output: Next.js default
5. Run database migrations before production traffic:

```powershell
npx.cmd prisma migrate deploy
```

6. Deploy preview, validate login and protected routes, then promote to production.

For custom CI, prefer `vercel build --prod` followed by `vercel deploy --prebuilt --prod`.

For Node hosting, install from the repository root, run `npx.cmd prisma migrate deploy`, run `npm.cmd run build -w apps/dashboard`, then start with `npm.cmd run start -w apps/dashboard` if the host supports persistent Node processes.

## Android Deployment With EAS

Do not use `https://your-production-dashboard.example.com/api` for real builds. Replace it with the actual deployed HTTPS dashboard/API URL before running EAS.

```powershell
cd apps/mobile
eas.cmd login
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd config --platform android --profile preview --non-interactive
eas.cmd build -p android --profile preview
eas.cmd build -p android --profile production
```

Optional EAS-hosted environment variables:

```powershell
cd apps/mobile
eas.cmd env:create preview --name EXPO_PUBLIC_API_URL --value https://YOUR-REAL-DASHBOARD-DOMAIN/api --visibility plaintext --non-interactive
eas.cmd env:create production --name EXPO_PUBLIC_API_URL --value https://YOUR-REAL-DASHBOARD-DOMAIN/api --visibility plaintext --non-interactive
```

The preview build produces an APK for direct testing. The production build produces an AAB for Google Play. Download artifacts from the EAS build URL printed by the command, from the Expo dashboard, or with `eas.cmd build:download` after selecting a completed build.

Submit after Google Play credentials and listing details are ready:

```powershell
cd apps/mobile
eas.cmd submit -p android --profile production
```

Before production submission:

- Confirm `android.package` is `com.novahrlite.mobile`.
- Upload Play Console signing and store metadata.
- Verify camera, location, notification, biometric, and document picker disclosures.
- Test both English and Arabic settings on a real Android device.

## iOS Deployment With EAS

Do not use `https://your-production-dashboard.example.com/api` for real builds. Replace it with the actual deployed HTTPS dashboard/API URL before running EAS.

```powershell
cd apps/mobile
eas.cmd login
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd config --platform ios --profile production --non-interactive
eas.cmd build -p ios --profile production
```

The iOS production build requires an Apple Developer account and App Store Connect access. EAS can manage certificates and provisioning profiles when the account has permission.

Submit after App Store Connect metadata and credentials are ready:

```powershell
cd apps/mobile
eas.cmd submit -p ios --profile production
```

Before production submission:

- Confirm `ios.bundleIdentifier` is `com.novahrlite.mobile`.
- Configure Apple Developer team, bundle ID, certificates, and provisioning profiles.
- Verify camera, Face ID, location, notification, and document picker privacy strings.
- Test both English and Arabic settings on a real iPhone.

## Windows Desktop Build

The Electron desktop wrapper loads the hosted dashboard and does not package PostgreSQL or the dashboard server.

Development:

```bash
npm.cmd run desktop:dev
```

Windows package and installer output:

```powershell
$env:NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
npm.cmd run desktop:pack
npm.cmd run desktop:build
```

Desktop output is written to `release/windows`.

## Store Submission Files

Store preparation files are in `store`:

- `STORE_LISTING.md`: Google Play and Apple App Store copy and metadata notes.
- `PRIVACY_POLICY_DRAFT.md`: legal-review draft for the public privacy policy.
- `RELEASE_CHECKLIST.md`: end-to-end release checklist for web, Android, iOS, and Windows.

## Troubleshooting

- `JWT_SECRET is required`: copy `.env.example` to `.env` and set a long secret.
- `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD must be set`: set this variable before adding employees from a production-mode dashboard. Use a temporary local value for development only.
- `Prisma validate failed`: confirm `DATABASE_URL` is set in the current shell or `.env`.
- `db:seed` cannot connect: start PostgreSQL and verify the database name, user, password, host, and port.
- `P1003 database does not exist`: create the database first, or start Docker with `POSTGRES_DB=nova_hr_lite`.
- Docker is not recognized: install/start Docker Desktop, or use an installed PostgreSQL service and create `nova_hr_lite` manually.
- PostgreSQL port is busy: run `Test-NetConnection localhost -Port 5432` and check whether another PostgreSQL service is already using the port.
- Dashboard cannot connect to Prisma in production mode: confirm `NOVA_HR_DATA_SOURCE` is not set to `mock`, and confirm `DATABASE_URL` points to the database you migrated and seeded.
- Expo warns about config: run `npx.cmd expo-doctor` from `apps/mobile`.
- Windows PowerShell blocks `eas.ps1`: use `eas.cmd` instead of `eas`.
- Expo phone cannot reach the API: set `EXPO_PUBLIC_API_URL` to `http://YOUR-LAN-IP:3000/api`, make sure both devices are on the same Wi-Fi, allow Node/port `3000` through Windows Firewall, and avoid VPNs that isolate LAN traffic.
- EAS cannot reach Expo: run `nslookup api.expo.dev` and `Test-NetConnection api.expo.dev -Port 443`.
- DNS cache issues: run `ipconfig /flushdns`, then `netsh winsock reset`, restart Windows, and retry `eas.cmd`.
- EAS DNS still fails: change DNS to `8.8.8.8` / `8.8.4.4` or `1.1.1.1` / `1.0.0.1`.
- Network security tools can block Expo: temporarily disable VPN, proxy, or firewall rules if company policy allows.
- If the network still cannot resolve Expo endpoints, try another network or a mobile hotspot.
- Expo start in CI: use `CI=1` instead of `--non-interactive`.
- Vercel cannot find Next.js: set the Vercel root directory to `apps/dashboard`.
- Arabic RTL does not visibly flip immediately: close and reopen the mobile app after changing language so native RTL layout can fully apply.

## Production Notes

Production mobile builds must use a real HTTPS API URL. Local Expo testing can use a LAN IP URL such as `http://YOUR-LAN-IP:3000/api`, but preview and production EAS builds should point to the deployed dashboard/API.

The dashboard and API are structured for production authentication, validation, RBAC, and deployment. Prisma/PostgreSQL is now the primary backend for dashboard pages, REST API routes, employee workflows, attendance, leave approvals, payroll reads, announcements, tasks, notifications, and dashboard analytics. Before onboarding real tenants, replace the temporary dashboard-created employee password flow with an invite or password-reset flow.

Use `release/PRODUCTION_BACKEND_DEPLOYMENT.md` to deploy the hosted HTTPS dashboard/API before starting Android or iOS EAS builds.
