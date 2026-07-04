# NOVA HR Lite Deployment Guide

These commands are written for Windows PowerShell.

For the full production backend/dashboard launch path, including hosted PostgreSQL, Vercel/Railway/Render settings, health checks, and EAS environment setup, use `release/PRODUCTION_BACKEND_DEPLOYMENT.md`.

## Local Dev Setup

```powershell
copy .env.example .env
npm.cmd install
npm.cmd run prisma:generate
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
npm.cmd run db:setup:local
```

This local setup uses `prisma db push` followed by the seed script. It is the fastest path for local development.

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

Run dashboard and mobile in separate PowerShell terminals. Local Expo testing can use a LAN IP URL; production mobile builds must use the deployed HTTPS API URL.

## Dashboard Local Run

```powershell
npm.cmd run dev:dashboard
```

Equivalent:

```powershell
npm.cmd run dev -w apps/dashboard
```

## Mobile Local Run

For real phones, use the LAN IP of your Windows machine. Do not use `localhost`.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="http://YOUR-LAN-IP:3000/api"
npm.cmd run dev
```

Equivalent root shortcut:

```powershell
npm.cmd run dev:mobile
```

## Production Database

Recommended hosted PostgreSQL providers:

- Neon
- Supabase
- Railway
- Render PostgreSQL
- AWS RDS
- Google Cloud SQL
- Azure Database for PostgreSQL

Production migration:

```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npx.cmd prisma migrate deploy
```

Seed only when intentionally creating demo/baseline users:

```powershell
npm.cmd run db:seed
```

## Dashboard On Vercel

1. Import the repository into Vercel.
2. Set root directory to `apps/dashboard`.
3. Add environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD`
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_API_URL`
4. Build with:

```powershell
npm.cmd run build -w apps/dashboard
```

5. Run `npx.cmd prisma migrate deploy` against the production database before enabling production traffic.

## Android APK Build

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p android --profile preview
```

The `preview` profile creates an APK for direct testing.

## Android AAB Build

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p android --profile production
```

The `production` profile creates an AAB for Google Play.

## iOS Build

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p ios --profile production
```

The `production` profile creates an App Store-ready build.

## EAS DNS Troubleshooting

Use `eas.cmd` on Windows PowerShell if `eas.ps1` is blocked.

Check DNS and HTTPS reachability:

```powershell
nslookup api.expo.dev
Test-NetConnection api.expo.dev -Port 443
```

Try DNS repair:

```powershell
ipconfig /flushdns
netsh winsock reset
```

Restart Windows after `netsh winsock reset`, then retry the `eas.cmd build` command.

If DNS still fails:

- Change DNS to `8.8.8.8` / `8.8.4.4` or `1.1.1.1` / `1.0.0.1`.
- Temporarily disable VPN, proxy, or firewall rules if they are blocking Expo and policy allows it.
- Try another network or a mobile hotspot.

## Play Store Credential Checklist

- Google Play Developer account.
- App created in Play Console.
- Package name: `com.novahrlite.mobile`.
- Service account JSON with release permissions.
- Internal testing track configured.
- Privacy policy URL.
- Data Safety form completed.
- Store listing, screenshots, app icon, feature graphic, category, and contact email.

## App Store Credential Checklist

- Apple Developer Program account.
- App Store Connect app created.
- Bundle ID: `com.novahrlite.mobile`.
- Certificates and provisioning profiles, or EAS-managed credentials.
- App privacy details.
- Age rating, category, support URL, marketing URL, screenshots, and review notes.

## Windows Desktop

```powershell
$env:NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
npm.cmd run desktop:build
```

Desktop artifacts are written to `release/windows`.
