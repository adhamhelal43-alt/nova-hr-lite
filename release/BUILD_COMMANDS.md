# NOVA HR Lite Build Commands

These commands are written for Windows PowerShell.

## Install And Validate

```powershell
npm.cmd install
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build -w apps/dashboard
npm.cmd run prisma:generate
npm.cmd run prisma:validate
```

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

Run dashboard and mobile in separate PowerShell terminals. Do not use `localhost` for mobile testing on a physical phone.

## Local Database Setup

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nova_hr_lite?schema=public"
npm.cmd run db:setup:local
```

Equivalent split commands:

```powershell
npm.cmd run db:push
npm.cmd run db:seed
```

## Production Database Migration

```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
npx.cmd prisma migrate deploy
```

Do not run `npm.cmd run db:seed` on real production unless intentionally creating demo users.

## Dashboard Local

```powershell
npm.cmd run dev:dashboard
```

Equivalent workspace command:

```powershell
npm.cmd run dev -w apps/dashboard
```

## Mobile Local

Use your computer's LAN IP, not localhost, when testing on a physical phone.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="http://YOUR-LAN-IP:3000/api"
npm.cmd run dev
```

Equivalent root shortcut:

```powershell
npm.cmd run dev:mobile
```

## Expo Export Validation

```powershell
cd apps/mobile
npx.cmd expo-doctor
npx.cmd expo export --platform android
npx.cmd expo export --platform ios
```

## Android APK For Direct Testing

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p android --profile preview
```

Expected output: Android APK.

## Android AAB For Google Play

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p android --profile production
```

Expected output: Android App Bundle.

## iOS Production Build For App Store

Replace `https://YOUR-REAL-DASHBOARD-DOMAIN/api` with the deployed HTTPS dashboard/API URL. Do not use `https://your-production-dashboard.example.com/api` for real builds.

```powershell
cd apps/mobile
$env:EXPO_PUBLIC_API_URL="https://YOUR-REAL-DASHBOARD-DOMAIN/api"
eas.cmd build -p ios --profile production
```

Expected output: App Store-ready iOS build.

## EAS DNS Troubleshooting

Use `eas.cmd`, not `eas`, on Windows PowerShell if script execution blocks `eas.ps1`.

Diagnose:

```powershell
nslookup api.expo.dev
Test-NetConnection api.expo.dev -Port 443
```

Fix options:

```powershell
ipconfig /flushdns
netsh winsock reset
```

Then restart Windows. If DNS still fails, change DNS to `8.8.8.8` / `8.8.4.4` or `1.1.1.1` / `1.0.0.1`, temporarily disable a blocking VPN/proxy/firewall if allowed, or try another network/mobile hotspot.

## Store Submit

```powershell
cd apps/mobile
eas.cmd submit -p android --profile production
eas.cmd submit -p ios --profile production
```

## Windows Desktop EXE

```powershell
$env:NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
npm.cmd run desktop:pack
npm.cmd run desktop:build
```

Expected output: Windows desktop artifacts in `release/windows`.
