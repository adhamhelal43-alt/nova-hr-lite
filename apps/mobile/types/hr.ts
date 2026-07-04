export type RequestType =
  | "leave"
  | "hr_letter"
  | "expense"
  | "overtime"
  | "work_from_home"
  | "general";

export type RequestStatus = "pending" | "approved" | "rejected" | "cancelled";

export type AttendanceStatus = "not_started" | "checked_in" | "checked_out";

export type NotificationKind = "approval" | "attendance" | "document" | "announcement";

export type DocumentKind = "pdf" | "image" | "letter" | "id";

export type TaskStatus = "pending" | "in_progress" | "done";

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  manager: string;
  location: string;
  avatarColor: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
}

export interface LeaveBalance {
  type: "Annual" | "Sick" | "Remote" | "Emergency";
  available: number;
  used: number;
  unit: "days";
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  publishedAt: string;
}

export interface DashboardSummary {
  employee: Employee;
  todayStatus: {
    label: string;
    detail: string;
    status: AttendanceStatus;
  };
  attendanceSummary: {
    workedHours: number;
    expectedHours: number;
    weekProgress: number;
  };
  leaveBalances: LeaveBalance[];
  pendingApprovals: number;
  openRequests: number;
  unreadNotifications: number;
  announcements: Announcement[];
}

export interface AttendanceRecord {
  id: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  hours: number;
  status: "complete" | "active" | "missed";
  locationLabel: string;
  selfieUri?: string;
}

export interface AttendanceState {
  todayStatus: AttendanceStatus;
  currentRecord: AttendanceRecord | null;
  history: AttendanceRecord[];
}

export interface HRRequest {
  id: string;
  type: RequestType;
  title: string;
  description: string;
  createdAt: string;
  status: RequestStatus;
  employeeName: string;
  meta?: {
    amount?: number;
    days?: number;
    fromDate?: string;
    toDate?: string;
  };
}

export interface ApprovalItem {
  id: string;
  requestId: string;
  type: RequestType;
  employeeName: string;
  department: string;
  submittedAt: string;
  summary: string;
  status: RequestStatus;
  managerComment?: string;
}

export interface NotificationItem {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface EmployeeDocument {
  id: string;
  title: string;
  kind: DocumentKind;
  owner: string;
  uploadedAt: string;
  sizeLabel: string;
  uri?: string;
}

export interface PayslipItem {
  id: string;
  month: string;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  visible: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  assignedBy: string;
  dueDate: string;
  status: TaskStatus;
}

export interface LoginResult {
  token: string;
  employee: Employee;
}

export interface RequestDraft {
  type: RequestType;
  title: string;
  description: string;
  meta?: HRRequest["meta"];
}

export interface UploadDraft {
  title: string;
  kind: DocumentKind;
  uri?: string;
  sizeLabel?: string;
}
