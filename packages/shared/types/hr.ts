export type Language = "en" | "ar";

export type UserRole = "EMPLOYEE" | "MANAGER" | "HR_ADMIN" | "SUPER_ADMIN";

export type EmploymentStatus = "ACTIVE" | "DISABLED";

export type AttendanceStatus = "PRESENT" | "LATE" | "ABSENT" | "CHECKED_IN" | "CHECKED_OUT";

export type LeaveStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

export type LeaveTypeCode = "ANNUAL" | "SICK" | "UNPAID";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "DONE";

export type NotificationType = "LEAVE" | "ANNOUNCEMENT" | "ATTENDANCE" | "TASK" | "PAYSLIP";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: EmploymentStatus;
  preferredLanguage: Language;
  employeeId?: string;
}

export interface Department {
  id: string;
  name: string;
  managerId?: string;
  employeeCount: number;
}

export interface EmployeeProfile {
  id: string;
  userId: string;
  employeeNo: string;
  fullName: string;
  jobTitle: string;
  departmentId: string;
  departmentName: string;
  managerId?: string;
  managerName?: string;
  email: string;
  phone: string;
  location: string;
  salaryMonthly: number;
  status: EmploymentStatus;
  startDate: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  documents: string[];
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  departmentName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
  notes?: string;
  locationLabel?: string;
}

export interface LeaveType {
  id: string;
  code: LeaveTypeCode;
  name: string;
  annualAllowance: number;
  requiresAttachment: boolean;
}

export interface LeaveBalance {
  id: string;
  employeeId: string;
  leaveTypeCode: LeaveTypeCode;
  total: number;
  used: number;
  remaining: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  departmentName: string;
  leaveTypeCode: LeaveTypeCode;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  attachmentName?: string;
  status: LeaveStatus;
  managerId?: string;
  managerName?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface Payslip {
  id: string;
  employeeId: string;
  month: string;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  pdfUrl?: string;
  visibleToEmployee: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  targetDepartmentId?: string;
  targetLabel: string;
  published: boolean;
  readCount: number;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName: string;
  assignedByName: string;
  dueDate: string;
  status: TaskStatus;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface CompanySettings {
  id: string;
  companyName: string;
  logoUrl?: string;
  workingDays: string[];
  workingHoursStart: string;
  workingHoursEnd: string;
  defaultLanguage: Language;
  attendancePolicy: string;
  leavePolicy: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}

export interface DashboardAnalytics {
  totalEmployees: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  pendingLeaveRequests: number;
  attendanceTrend: { label: string; present: number; late: number; absent: number }[];
  recentActivity: AuditLog[];
}
