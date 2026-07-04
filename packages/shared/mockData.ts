import type {
  Announcement,
  AttendanceRecord,
  AuditLog,
  CompanySettings,
  DashboardAnalytics,
  Department,
  EmployeeProfile,
  LeaveBalance,
  LeaveRequest,
  LeaveType,
  Notification,
  Payslip,
  Task,
  User
} from "./types/hr";

export const users: User[] = [
  {
    id: "user-super-admin",
    email: "super@novahr.test",
    name: "Nadia Cole",
    role: "SUPER_ADMIN",
    status: "ACTIVE",
    preferredLanguage: "en",
    employeeId: "emp-001"
  },
  {
    id: "user-hr-admin",
    email: "hr@novahr.test",
    name: "Omar Haddad",
    role: "HR_ADMIN",
    status: "ACTIVE",
    preferredLanguage: "en",
    employeeId: "emp-002"
  },
  {
    id: "user-manager-1",
    email: "manager@novahr.test",
    name: "Maya Ellis",
    role: "MANAGER",
    status: "ACTIVE",
    preferredLanguage: "en",
    employeeId: "emp-003"
  },
  {
    id: "user-manager-2",
    email: "operations@novahr.test",
    name: "Yara Mansour",
    role: "MANAGER",
    status: "ACTIVE",
    preferredLanguage: "ar",
    employeeId: "emp-004"
  },
  ...Array.from({ length: 10 }, (_, index) => ({
    id: `user-employee-${index + 1}`,
    email: `employee${index + 1}@novahr.test`,
    name: [
      "Lina Farah",
      "Jonas Meyer",
      "Priya Raman",
      "Samir Khaled",
      "Ella Morgan",
      "Hassan Saleh",
      "Mina Adel",
      "Sara Wilson",
      "Theo Grant",
      "Rania Nasser"
    ][index],
    role: "EMPLOYEE" as const,
    status: "ACTIVE" as const,
    preferredLanguage: index % 3 === 0 ? ("ar" as const) : ("en" as const),
    employeeId: `emp-${String(index + 5).padStart(3, "0")}`
  }))
];

export const departments: Department[] = [
  { id: "dept-people", name: "People", managerId: "emp-003", employeeCount: 5 },
  { id: "dept-operations", name: "Operations", managerId: "emp-004", employeeCount: 5 },
  { id: "dept-finance", name: "Finance", managerId: "emp-002", employeeCount: 4 }
];

const titles = [
  "Chief People Officer",
  "HR Admin",
  "People Manager",
  "Operations Manager",
  "Payroll Specialist",
  "Product Designer",
  "Finance Analyst",
  "Support Lead",
  "Recruiter",
  "Operations Coordinator",
  "Office Manager",
  "Accountant",
  "People Partner",
  "HR Assistant"
];

export const employees: EmployeeProfile[] = users.map((user, index) => {
  const department = departments[index % departments.length];
  const manager = index < 4 ? undefined : users[2 + (index % 2)];

  return {
    id: user.employeeId ?? `emp-${index + 1}`,
    userId: user.id,
    employeeNo: `NOVA-${String(index + 1).padStart(4, "0")}`,
    fullName: user.name,
    jobTitle: titles[index] ?? "Employee",
    departmentId: department.id,
    departmentName: department.name,
    managerId: manager?.employeeId,
    managerName: manager?.name,
    email: user.email,
    phone: `+1 555 01${String(100 + index).slice(-3)}`,
    location: index % 4 === 0 ? "Remote" : "HQ",
    salaryMonthly: 4000 + index * 350,
    status: user.status,
    startDate: `2025-${String((index % 9) + 1).padStart(2, "0")}-15`,
    emergencyContact: {
      name: `${user.name.split(" ")[0]} Contact`,
      relation: index % 2 === 0 ? "Spouse" : "Sibling",
      phone: `+1 555 02${String(200 + index).slice(-3)}`
    },
    documents: ["Employment contract", "ID copy"]
  };
});

export const attendanceRecords: AttendanceRecord[] = employees.slice(0, 12).map((employee, index) => ({
  id: `att-${index + 1}`,
  employeeId: employee.id,
  employeeName: employee.fullName,
  departmentName: employee.departmentName,
  date: "2026-06-29",
  checkIn: index % 5 === 0 ? undefined : index % 3 === 0 ? "09:18" : "08:56",
  checkOut: index % 4 === 0 ? undefined : "17:05",
  status: index % 5 === 0 ? "ABSENT" : index % 3 === 0 ? "LATE" : "PRESENT",
  notes: index % 3 === 0 ? "Traffic delay noted" : undefined,
  locationLabel: index % 4 === 0 ? "Remote" : "HQ"
}));

export const leaveTypes: LeaveType[] = [
  { id: "lt-annual", code: "ANNUAL", name: "Annual leave", annualAllowance: 21, requiresAttachment: false },
  { id: "lt-sick", code: "SICK", name: "Sick leave", annualAllowance: 10, requiresAttachment: true },
  { id: "lt-unpaid", code: "UNPAID", name: "Unpaid leave", annualAllowance: 30, requiresAttachment: false }
];

export const leaveBalances: LeaveBalance[] = employees.flatMap((employee) =>
  leaveTypes.map((type, index) => ({
    id: `bal-${employee.id}-${type.code}`,
    employeeId: employee.id,
    leaveTypeCode: type.code,
    total: type.annualAllowance,
    used: index + (employee.id.endsWith("1") ? 2 : 0),
    remaining: type.annualAllowance - index - (employee.id.endsWith("1") ? 2 : 0)
  }))
);

export const leaveRequests: LeaveRequest[] = [
  {
    id: "leave-001",
    employeeId: "emp-006",
    employeeName: "Jonas Meyer",
    departmentName: "Finance",
    leaveTypeCode: "ANNUAL",
    startDate: "2026-07-08",
    endDate: "2026-07-10",
    days: 3,
    reason: "Family travel",
    status: "PENDING",
    managerId: "emp-003",
    managerName: "Maya Ellis",
    createdAt: "2026-06-28T09:00:00.000Z"
  },
  {
    id: "leave-002",
    employeeId: "emp-007",
    employeeName: "Priya Raman",
    departmentName: "People",
    leaveTypeCode: "SICK",
    startDate: "2026-06-24",
    endDate: "2026-06-24",
    days: 1,
    reason: "Medical appointment",
    attachmentName: "medical-note.pdf",
    status: "APPROVED",
    managerId: "emp-004",
    managerName: "Yara Mansour",
    createdAt: "2026-06-23T11:20:00.000Z"
  },
  {
    id: "leave-003",
    employeeId: "emp-008",
    employeeName: "Samir Khaled",
    departmentName: "Operations",
    leaveTypeCode: "UNPAID",
    startDate: "2026-07-01",
    endDate: "2026-07-02",
    days: 2,
    reason: "Personal matter",
    status: "REJECTED",
    rejectionReason: "Coverage needed for month close",
    managerId: "emp-004",
    managerName: "Yara Mansour",
    createdAt: "2026-06-22T14:45:00.000Z"
  }
];

export const payslips: Payslip[] = employees.slice(0, 8).map((employee, index) => ({
  id: `pay-${index + 1}`,
  employeeId: employee.id,
  month: "2026-06",
  grossSalary: employee.salaryMonthly,
  deductions: 320 + index * 25,
  netSalary: employee.salaryMonthly - 320 - index * 25,
  pdfUrl: "#",
  visibleToEmployee: true
}));

export const announcements: Announcement[] = [
  {
    id: "ann-001",
    title: "Hybrid policy refresh",
    body: "Teams can request up to two remote days each week with manager approval.",
    targetLabel: "All employees",
    published: true,
    readCount: 18,
    createdAt: "2026-06-25T10:00:00.000Z"
  },
  {
    id: "ann-002",
    title: "Payroll window closes",
    body: "Please submit corrections before Wednesday at 12:00.",
    targetDepartmentId: "dept-finance",
    targetLabel: "Finance",
    published: true,
    readCount: 5,
    createdAt: "2026-06-27T12:30:00.000Z"
  }
];

export const tasks: Task[] = [
  {
    id: "task-001",
    title: "Upload signed handbook",
    description: "Add the latest signed employee handbook to your documents.",
    assigneeId: "emp-006",
    assigneeName: "Jonas Meyer",
    assignedByName: "Maya Ellis",
    dueDate: "2026-07-04",
    status: "PENDING"
  },
  {
    id: "task-002",
    title: "Review onboarding checklist",
    description: "Confirm all onboarding steps are done for the new finance analyst.",
    assigneeId: "emp-003",
    assigneeName: "Maya Ellis",
    assignedByName: "Omar Haddad",
    dueDate: "2026-07-02",
    status: "IN_PROGRESS"
  }
];

export const notifications: Notification[] = [
  {
    id: "note-001",
    userId: "user-employee-2",
    type: "LEAVE",
    title: "Leave approved",
    body: "Your sick leave request was approved.",
    read: false,
    createdAt: "2026-06-28T08:15:00.000Z"
  },
  {
    id: "note-002",
    userId: "user-manager-1",
    type: "ATTENDANCE",
    title: "Missing check-out reminder",
    body: "One team member did not check out yesterday.",
    read: false,
    createdAt: "2026-06-28T17:30:00.000Z"
  }
];

export const companySettings: CompanySettings = {
  id: "settings-001",
  companyName: "NOVA HR Lite Demo Company",
  workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  workingHoursStart: "09:00",
  workingHoursEnd: "17:00",
  defaultLanguage: "en",
  attendancePolicy: "Check in within 15 minutes of shift start. Location and selfie checks can be enabled by policy.",
  leavePolicy: "Annual, sick, and unpaid leave require manager approval."
};

export const auditLogs: AuditLog[] = [
  {
    id: "audit-001",
    actorId: "user-hr-admin",
    action: "Approved sick leave",
    entityType: "LeaveRequest",
    entityId: "leave-002",
    createdAt: "2026-06-28T09:20:00.000Z"
  },
  {
    id: "audit-002",
    actorId: "user-manager-1",
    action: "Created onboarding task",
    entityType: "Task",
    entityId: "task-001",
    createdAt: "2026-06-27T15:00:00.000Z"
  }
];

export const dashboardAnalytics: DashboardAnalytics = {
  totalEmployees: employees.length,
  presentToday: attendanceRecords.filter((record) => record.status === "PRESENT").length,
  absentToday: attendanceRecords.filter((record) => record.status === "ABSENT").length,
  lateToday: attendanceRecords.filter((record) => record.status === "LATE").length,
  pendingLeaveRequests: leaveRequests.filter((request) => request.status === "PENDING").length,
  attendanceTrend: [
    { label: "Mon", present: 10, late: 2, absent: 1 },
    { label: "Tue", present: 11, late: 1, absent: 1 },
    { label: "Wed", present: 9, late: 3, absent: 2 },
    { label: "Thu", present: 12, late: 1, absent: 0 },
    { label: "Fri", present: 10, late: 2, absent: 1 }
  ],
  recentActivity: auditLogs
};
