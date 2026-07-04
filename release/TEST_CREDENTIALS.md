# NOVA HR Lite Test Credentials

All seeded users use this password:

```text
Password123!
```

## Accounts

| Role | Email | Expected Access |
| --- | --- | --- |
| Super admin | `super@novahr.test` | Full dashboard and API access |
| HR admin | `hr@novahr.test` | Employees, departments, payroll, announcements, settings, manager tools |
| Manager | `manager@novahr.test` | Dashboard home, departments, attendance, leave approvals, tasks, employee profile reads |
| Employee | `employee1@novahr.test` | Mobile employee flows and employee-level API access |

## Notes

- Rotate or remove all test credentials before a public production launch.
- Do not seed demo accounts into a customer tenant unless the tenant is explicitly an internal pilot.
- Use a unique `JWT_SECRET` in every environment.
