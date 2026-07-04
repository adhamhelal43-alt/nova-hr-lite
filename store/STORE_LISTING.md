# NOVA HR Lite Store Listing

## App Identity

- App name: NOVA HR Lite
- Category: Business / Productivity
- Android package ID: `com.novahrlite.mobile`
- iOS bundle ID: `com.novahrlite.mobile`
- Version: `1.0.0`
- Android versionCode: `1`
- iOS buildNumber: `1`
- EAS project: `@adhamelsewedy92/nova-hr-lite`

## Google Play

Short description:

> Simple HR, attendance, leave, payslips, tasks, and announcements for growing teams.

Full description:

> NOVA HR Lite gives employees and managers a clean, mobile-first HR workspace. Employees can check in and out, review attendance history, submit leave requests, view payslips, read company announcements, track tasks, and keep profile details close at hand.
>
> Managers and HR teams can use the companion web dashboard to manage employees, departments, attendance, leave approvals, payroll records, announcements, tasks, and company settings.
>
> Built for simple daily use, NOVA HR Lite keeps HR workflows clear, friendly, and easy for non-technical teams.

Google Play assets needed:

- App icon: already configured from `apps/mobile/assets/icon.png`
- Feature graphic: 1024 x 500
- Phone screenshots: at least 2, recommended 6-8
- Tablet screenshots: optional unless tablet support is enabled
- Privacy policy URL: required before public release
- Production AAB from EAS production Android build

Data safety notes:

- Account information: email, name, employee profile
- Personal information: phone, emergency contact, job/department details
- Location: optional attendance check-in location
- Photos/files: optional selfie check-in and document attachments
- App activity: attendance, requests, approvals, tasks, notifications
- Security: JWT auth, secure token storage on mobile, HTTPS API required in production
- Data deletion: document the HR/admin process for removing employee accounts and records

## Apple App Store

App name:

> NOVA HR Lite

Subtitle:

> Simple HR for teams

Description:

> NOVA HR Lite is a friendly HR app for employees, managers, and HR teams. Employees can check in, track attendance, request leave, view payslips, read announcements, manage tasks, and access profile information from a simple mobile experience.
>
> The companion web dashboard helps HR teams manage employee records, departments, attendance, leave approvals, payroll visibility, announcements, tasks, roles, and company settings.
>
> NOVA HR Lite is built for teams that want essential HR workflows without heavy enterprise clutter.

Keywords:

> HR, attendance, payroll, leave, employees, manager, tasks, announcements

Apple assets needed:

- iPhone screenshots: required for supported device sizes
- iPad screenshots: not required while `supportsTablet` is false
- App icon: already configured from `apps/mobile/assets/icon.png`
- Privacy policy URL: required
- Production iOS build from EAS production iOS build

Privacy nutrition label notes:

- Contact info: email, phone
- User content: optional uploaded documents and photos
- Location: optional precise/coarse location during attendance check-in
- Identifiers: user ID / employee ID
- Usage data: attendance, requests, task status, notifications
- Diagnostics: only include if production monitoring is added

## Review Notes

Suggested review account:

- Use a non-production seeded/demo company account.
- Do not submit real employee data.
- Provide reviewer credentials only in the private store review notes, not in public listing copy.

Required backend:

- Mobile production builds must point to a deployed HTTPS API through `EXPO_PUBLIC_API_URL`.
- The dashboard/API must be deployed and reachable before store review.
