# NOVA HR Lite Environment Setup

## Root `.env`

```text
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
JWT_SECRET="change_me_in_production"
NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD="change_me_before_adding_real_users"
NEXT_PUBLIC_APP_NAME="NOVA HR Lite"
NEXT_PUBLIC_API_URL="https://your-production-dashboard.example.com/api"
EXPO_PUBLIC_API_URL="https://your-production-dashboard.example.com/api"
NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
UPLOAD_DIR="./uploads"
```

The `your-production-dashboard.example.com` value is a placeholder only. Do not use it in real deployments.

## Windows PowerShell Examples

PowerShell uses `$env:NAME="value"`:

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
$env:JWT_SECRET="change_me_in_production"
```

Do not use Unix-style `DATABASE_URL=value` in PowerShell.

## Local Run on Windows

Database:

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
$env:JWT_SECRET="nova_hr_lite_dev_secret_change_me"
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

Run dashboard and mobile in separate PowerShell terminals. Mobile local testing must use the Windows machine's LAN IP, not `localhost`.

## Mobile Local `.env`

`apps/mobile/.env.example` contains:

```text
EXPO_PUBLIC_API_URL="http://YOUR-LAN-IP:3000/api"
```

Use your Windows machine's LAN IP for physical phone testing. Do not use `localhost`, because that points to the phone itself.

For EAS preview and production builds, use the deployed backend/API URL:

```powershell
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
```

The Expo config rejects preview/production EAS builds when this value is missing or points to localhost. Production mobile builds must use a real HTTPS API URL.

You can also store the value in EAS for cloud builds:

```powershell
cd apps/mobile
eas.cmd env:create preview --name EXPO_PUBLIC_API_URL --value https://YOUR-REAL-DASHBOARD-DOMAIN/api --visibility plaintext --non-interactive
eas.cmd env:create production --name EXPO_PUBLIC_API_URL --value https://YOUR-REAL-DASHBOARD-DOMAIN/api --visibility plaintext --non-interactive
```

## Dashboard Production

Set these in Vercel:

- `DATABASE_URL`
- `JWT_SECRET`
- `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD`
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_API_URL`

## Desktop Production

Set before launching or packaging the desktop app:

```powershell
$env:NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
```

If `NOVA_HR_DASHBOARD_URL` is missing in a packaged app, the desktop wrapper shows a friendly configuration page instead of trying to load localhost.

## Secret Rules

- Never commit `.env`, service account JSON files, signing keys, provisioning profiles, or production secrets.
- `NEXT_PUBLIC_` and `EXPO_PUBLIC_` values are visible to clients; never put secrets in them.
- Use different `JWT_SECRET` values for local, preview, and production.
