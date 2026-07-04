# NOVA HR Lite Windows Desktop Build

The Windows desktop app is an Electron wrapper for the hosted NOVA HR Lite dashboard.

## Development

Start the dashboard locally, then run:

```bash
npm.cmd run desktop:dev
```

Development loads:

```text
http://localhost:3000
```

Override with:

```powershell
$env:NOVA_HR_DESKTOP_DEV_URL="http://localhost:3000"
```

## Production Packaging

Set the deployed dashboard URL:

```powershell
$env:NOVA_HR_DASHBOARD_URL="https://your-production-dashboard.example.com"
npm.cmd run desktop:build
```

Primary outputs are written to:

```text
release/windows/NOVA-HR-Lite-Setup-1.0.0-x64.exe
release/windows/NOVA-HR-Lite-Portable-1.0.0-x64.exe
release/windows/win-unpacked/NOVA HR Lite.exe
```

## Behavior

- Packaged builds load `NOVA_HR_DASHBOARD_URL`.
- Packaged builds do not load localhost.
- If `NOVA_HR_DASHBOARD_URL` is missing, the app displays a friendly configuration page.
- PostgreSQL is not packaged inside the EXE.
