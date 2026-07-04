# NOVA HR Lite Production Backend And Dashboard Deployment

Date: 2026-07-04

This guide prepares the production HTTPS dashboard/API URL used by the mobile app:

```text
EXPO_PUBLIC_API_URL="https://YOUR-PRODUCTION-DOMAIN.com/api"
```

Do not start Android or iOS EAS builds until this URL exists, is HTTPS, and passes the smoke tests below.

## Recommended Hosting Path

Recommended first path: Vercel for the Next.js dashboard/API plus a hosted PostgreSQL database from Neon, Supabase, Railway, Render PostgreSQL, or another managed PostgreSQL provider.

Why this path fits NOVA HR Lite:

- The dashboard is a Next.js App Router app with API route handlers.
- Prisma/PostgreSQL is the primary backend.
- The mobile app only needs a stable HTTPS API origin.
- Vercel handles HTTPS, Next.js server routes, preview deployments, and production domains with the least operational work.

Use Railway or Render as the alternative when you want the Next.js server and PostgreSQL managed in one provider, or when you prefer an always-on Node service with a single platform dashboard.

## Production PostgreSQL

Create a hosted PostgreSQL database, then use a production connection string in this format:

```text
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
```

For providers that require SSL query parameters, use the exact URL they give you, for example:

```text
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require&schema=public"
```

Run migrations before production traffic:

```powershell
cd "C:\Users\Administrator\Documents\New project 2"
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npx.cmd prisma migrate deploy
```

Only seed production intentionally:

```powershell
cd "C:\Users\Administrator\Documents\New project 2"
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npm.cmd run db:seed
```

Do not seed a real customer tenant with public demo users unless the deployment is explicitly a demo or internal pilot.

## Required Production Environment Variables

Set these in the hosting provider:

- `DATABASE_URL`: hosted PostgreSQL URL.
- `JWT_SECRET`: long random production secret.
- `NOVA_HR_DATA_SOURCE`: set to `prisma`.
- `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD`: temporary password used only when HR creates users directly before an invite/reset flow exists.
- `NEXT_PUBLIC_APP_NAME`: `NOVA HR Lite`.
- `NEXT_PUBLIC_API_URL`: `https://YOUR-PRODUCTION-DOMAIN.com/api` if the deployed dashboard needs an explicit public API origin.
- `NOVA_HR_DASHBOARD_URL`: `https://YOUR-PRODUCTION-DOMAIN.com` for desktop builds, not required by the hosted dashboard itself.
- `UPLOAD_DIR`: optional local path for future upload adapters.

No additional cookie/session env var is required. The dashboard uses the fixed HTTP-only cookie name `nova_hr_lite_token`; production cookies include the `Secure` attribute automatically when `NODE_ENV=production`.

Do not commit real values to source control.

## Vercel Deployment

Status in this environment:

- `vercel.cmd` is not installed.
- No production `DATABASE_URL`, `JWT_SECRET`, or production domain is configured locally.
- Deployment was prepared, but not run.

Recommended Vercel project settings:

- Framework preset: Next.js
- Root directory: `apps/dashboard`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: Next.js default
- Production domain: configure a custom HTTPS domain before mobile release

Because Prisma schema and workspace packages live at the repository root, run Prisma migrations from the repository root before deploying production traffic.

PowerShell deployment flow:

```powershell
cd "C:\Users\Administrator\Documents\New project 2"

vercel.cmd login
vercel.cmd link

vercel.cmd env add DATABASE_URL production
vercel.cmd env add JWT_SECRET production
vercel.cmd env add NOVA_HR_DATA_SOURCE production
vercel.cmd env add NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD production
vercel.cmd env add NEXT_PUBLIC_APP_NAME production
vercel.cmd env add NEXT_PUBLIC_API_URL production

$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npx.cmd prisma migrate deploy

vercel.cmd deploy --prod
```

After Vercel prints the production URL, set:

```text
NEXT_PUBLIC_API_URL="https://YOUR-PRODUCTION-DOMAIN.com/api"
```

If using a generated Vercel URL first, replace it with a stable custom domain before store submission.

## Railway Or Render Alternative

Use this path when you want a persistent Node server and PostgreSQL on the same platform.

Root directory:

```text
.
```

Build command:

```bash
npm install && npx prisma generate && npx prisma migrate deploy && npm run build -w apps/dashboard
```

Start command:

```bash
npm run start -w apps/dashboard
```

Environment variables:

```text
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
JWT_SECRET="REPLACE_WITH_LONG_RANDOM_SECRET"
NOVA_HR_DATA_SOURCE="prisma"
NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD="REPLACE_WITH_TEMPORARY_PASSWORD"
NEXT_PUBLIC_APP_NAME="NOVA HR Lite"
NEXT_PUBLIC_API_URL="https://YOUR-PRODUCTION-DOMAIN.com/api"
```

Use the provider's public HTTPS service URL or custom domain as the dashboard domain.

## Production Smoke Test Plan

After deployment, test the production base URL:

```powershell
$baseUrl="https://YOUR-PRODUCTION-DOMAIN.com"
$apiUrl="$baseUrl/api"
```

Health:

```powershell
Invoke-RestMethod "$apiUrl/health"
```

Login:

```powershell
$adminLogin = Invoke-RestMethod "$apiUrl/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"hr@novahr.test","password":"Password123!"}'
$employeeLogin = Invoke-RestMethod "$apiUrl/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"employee1@novahr.test","password":"Password123!"}'
```

Use the returned bearer token for protected API tests:

```powershell
$headers = @{ Authorization = "Bearer $($adminLogin.data.token)" }
Invoke-RestMethod "$apiUrl/auth/me" -Headers $headers
Invoke-RestMethod "$apiUrl/dashboard/analytics" -Headers $headers
Invoke-RestMethod "$apiUrl/employees" -Headers $headers
Invoke-RestMethod "$apiUrl/leaves" -Headers $headers
Invoke-RestMethod "$apiUrl/attendance" -Headers $headers
```

Test persisted dashboard actions:

- Add an employee through `POST /api/employees`.
- Reload `GET /api/employees` and confirm the employee exists.
- Disable the employee through `PATCH /api/employees/[id]`.
- Reload and confirm status persists.
- Approve or reject a pending leave request through `POST /api/leaves/[id]/approve` or `POST /api/leaves/[id]/reject`.
- Reload leave requests and leave balances to confirm persistence.

Mobile-compatible endpoints:

- `GET /api/auth/me`
- `GET /api/attendance/history`
- `POST /api/attendance/check-in`
- `POST /api/attendance/check-out`
- `GET /api/leaves`
- `POST /api/leaves`
- `GET /api/payslips`
- `GET /api/announcements`
- `GET /api/tasks`
- `PATCH /api/tasks/[id]`
- `GET /api/notifications`
- `POST /api/notifications/mark-read`

## Prepare EAS After Production URL Exists

EAS environment variables are enough. The build profiles in `apps/mobile/eas.json` now explicitly select `development`, `preview`, and `production` environments.

Use the EAS-supported `plaintext` visibility value for this public mobile URL:

```powershell
cd "C:\Users\Administrator\Documents\New project 2\apps\mobile"
eas.cmd env:create --environment production --name EXPO_PUBLIC_API_URL --value "https://YOUR-PRODUCTION-DOMAIN.com/api" --visibility plaintext --non-interactive --force
```

For preview APK builds, also set the preview environment:

```powershell
cd "C:\Users\Administrator\Documents\New project 2\apps\mobile"
eas.cmd env:create --environment preview --name EXPO_PUBLIC_API_URL --value "https://YOUR-PRODUCTION-DOMAIN.com/api" --visibility plaintext --non-interactive --force
```

Do not run these EAS build commands until the production API URL is confirmed:

```powershell
cd "C:\Users\Administrator\Documents\New project 2\apps\mobile"
eas.cmd build -p android --profile preview
eas.cmd build -p android --profile production
eas.cmd build -p ios --profile production
```
