import {
  announcements,
  attendanceRecords,
  auditLogs,
  companySettings,
  dashboardAnalytics,
  departments,
  employees,
  leaveBalances,
  leaveRequests,
  leaveTypes,
  notifications,
  payslips,
  tasks,
  users
} from "@nova-hr-lite/shared";
import type {
  Announcement,
  AttendanceRecord,
  AuditLog,
  Department,
  EmployeeProfile,
  LeaveRequest,
  Notification,
  Payslip,
  Task,
  User
} from "@nova-hr-lite/shared";

export type Store = {
  users: User[];
  employees: EmployeeProfile[];
  departments: Department[];
  attendanceRecords: AttendanceRecord[];
  leaveRequests: LeaveRequest[];
  leaveTypes: typeof leaveTypes;
  leaveBalances: typeof leaveBalances;
  payslips: Payslip[];
  announcements: Announcement[];
  tasks: Task[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  companySettings: typeof companySettings;
};

const store: Store = {
  users: [...users],
  employees: [...employees],
  departments: [...departments],
  attendanceRecords: [...attendanceRecords],
  leaveRequests: [...leaveRequests],
  leaveTypes: [...leaveTypes],
  leaveBalances: [...leaveBalances],
  payslips: [...payslips],
  announcements: [...announcements],
  tasks: [...tasks],
  notifications: [...notifications],
  auditLogs: [...auditLogs],
  companySettings: { ...companySettings }
};

export function getStore() {
  return store;
}

export function getAnalytics() {
  const presentToday = store.attendanceRecords.filter((record) => record.status === "PRESENT").length;
  const absentToday = store.attendanceRecords.filter((record) => record.status === "ABSENT").length;
  const lateToday = store.attendanceRecords.filter((record) => record.status === "LATE").length;

  return {
    ...dashboardAnalytics,
    totalEmployees: store.employees.filter((employee) => employee.status === "ACTIVE").length,
    presentToday,
    absentToday,
    lateToday,
    pendingLeaveRequests: store.leaveRequests.filter((request) => request.status === "PENDING").length,
    recentActivity: store.auditLogs.slice(0, 6)
  };
}

export function addAuditLog(actorId: string, action: string, entityType: string, entityId: string) {
  store.auditLogs.unshift({
    id: `audit-${Date.now().toString(36)}`,
    actorId,
    action,
    entityType,
    entityId,
    createdAt: new Date().toISOString()
  });
}
