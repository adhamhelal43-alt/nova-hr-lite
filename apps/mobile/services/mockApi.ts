import type {
  ApprovalItem,
  AnnouncementItem,
  AttendanceRecord,
  AttendanceStatus,
  AttendanceState,
  DashboardSummary,
  Employee,
  EmployeeDocument,
  HRRequest,
  LoginResult,
  NotificationKind,
  NotificationItem,
  PayslipItem,
  RequestDraft,
  RequestStatus,
  RequestType,
  TaskItem,
  TaskStatus,
  UploadDraft
} from "@/types/hr";
import { getSession } from "@/lib/authStorage";
import { getApiBaseUrl } from "@/lib/runtimeConfig";

const employee: Employee = {
  id: "emp-001",
  name: "Maya Ellis",
  email: "maya.ellis@novahr.example",
  phone: "+1 555 014 2088",
  role: "People Operations Lead",
  department: "People",
  manager: "Omar Haddad",
  location: "New York HQ",
  avatarColor: "#2563EB",
  emergencyContact: {
    name: "Lina Ellis",
    relation: "Sister",
    phone: "+1 555 019 4402"
  }
};

const directory: Employee[] = [
  employee,
  {
    id: "emp-002",
    name: "Omar Haddad",
    email: "omar.haddad@novahr.example",
    phone: "+1 555 017 1161",
    role: "Director of Operations",
    department: "Operations",
    manager: "Nadia Cole",
    location: "New York HQ",
    avatarColor: "#38BDF8",
    emergencyContact: {
      name: "Rana Haddad",
      relation: "Spouse",
      phone: "+1 555 019 9910"
    }
  },
  {
    id: "emp-003",
    name: "Priya Raman",
    email: "priya.raman@novahr.example",
    phone: "+1 555 019 4470",
    role: "Finance Manager",
    department: "Finance",
    manager: "Omar Haddad",
    location: "Boston",
    avatarColor: "#476A9D",
    emergencyContact: {
      name: "Dev Raman",
      relation: "Brother",
      phone: "+1 555 016 2124"
    }
  },
  {
    id: "emp-004",
    name: "Jonas Meyer",
    email: "jonas.meyer@novahr.example",
    phone: "+1 555 012 8811",
    role: "Product Designer",
    department: "Product",
    manager: "Maya Ellis",
    location: "Remote",
    avatarColor: "#9A5C67",
    emergencyContact: {
      name: "Elsa Meyer",
      relation: "Parent",
      phone: "+1 555 019 1108"
    }
  },
  {
    id: "emp-005",
    name: "Nadia Cole",
    email: "nadia.cole@novahr.example",
    phone: "+1 555 018 7763",
    role: "Chief People Officer",
    department: "Leadership",
    manager: "Board",
    location: "New York HQ",
    avatarColor: "#67568C",
    emergencyContact: {
      name: "Marcus Cole",
      relation: "Spouse",
      phone: "+1 555 015 2341"
    }
  }
];

const announcements = [
  {
    id: "ann-001",
    title: "June payroll locked",
    message: "Payroll changes are locked. Contact People Ops for urgent corrections.",
    publishedAt: "Today"
  },
  {
    id: "ann-002",
    title: "Wellness stipend refresh",
    message: "New annual wellness balances are now visible under benefits.",
    publishedAt: "Yesterday"
  }
];

let attendanceState: AttendanceState = {
  todayStatus: "not_started",
  currentRecord: null,
  history: [
    {
      id: "att-003",
      date: "Fri, Jun 26",
      checkIn: "08:56",
      checkOut: "17:10",
      hours: 8.2,
      status: "complete",
      locationLabel: "New York HQ"
    },
    {
      id: "att-002",
      date: "Thu, Jun 25",
      checkIn: "09:04",
      checkOut: "17:22",
      hours: 8.3,
      status: "complete",
      locationLabel: "New York HQ"
    },
    {
      id: "att-001",
      date: "Wed, Jun 24",
      checkIn: null,
      checkOut: null,
      hours: 0,
      status: "missed",
      locationLabel: "Remote"
    }
  ]
};

let requests: HRRequest[] = [
  {
    id: "req-003",
    type: "leave",
    title: "Annual leave",
    description: "Family trip from July 8 to July 10.",
    createdAt: "Today",
    status: "pending",
    employeeName: employee.name,
    meta: {
      days: 3,
      fromDate: "2026-07-08",
      toDate: "2026-07-10"
    }
  },
  {
    id: "req-002",
    type: "expense",
    title: "Client lunch",
    description: "Lunch after onboarding workshop.",
    createdAt: "Jun 22",
    status: "approved",
    employeeName: employee.name,
    meta: {
      amount: 86
    }
  },
  {
    id: "req-001",
    type: "hr_letter",
    title: "Employment verification",
    description: "Letter for visa appointment.",
    createdAt: "Jun 20",
    status: "rejected",
    employeeName: employee.name
  }
];

let approvals: ApprovalItem[] = [
  {
    id: "ap-003",
    requestId: "req-003",
    type: "leave",
    employeeName: "Jonas Meyer",
    department: "Product",
    submittedAt: "Today",
    summary: "Annual leave for 3 days in July.",
    status: "pending"
  },
  {
    id: "ap-002",
    requestId: "req-010",
    type: "work_from_home",
    employeeName: "Priya Raman",
    department: "Finance",
    submittedAt: "Yesterday",
    summary: "WFH request for month-end reporting day.",
    status: "pending"
  },
  {
    id: "ap-001",
    requestId: "req-009",
    type: "overtime",
    employeeName: "Omar Haddad",
    department: "Operations",
    submittedAt: "Jun 21",
    summary: "Overtime for launch support.",
    status: "approved",
    managerComment: "Approved for payroll."
  }
];

let notifications: NotificationItem[] = [
  {
    id: "note-004",
    kind: "approval",
    title: "Leave request pending",
    message: "Jonas Meyer is waiting for your decision.",
    createdAt: "5m ago",
    read: false
  },
  {
    id: "note-003",
    kind: "attendance",
    title: "Check-in reminder",
    message: "You have not checked in for today.",
    createdAt: "1h ago",
    read: false
  },
  {
    id: "note-002",
    kind: "document",
    title: "Document verified",
    message: "Your signed handbook has been verified.",
    createdAt: "Yesterday",
    read: true
  },
  {
    id: "note-001",
    kind: "announcement",
    title: "Policy update",
    message: "Hybrid work policy has a refreshed approval path.",
    createdAt: "Jun 23",
    read: true
  }
];

let documents: EmployeeDocument[] = [
  {
    id: "doc-003",
    title: "Signed handbook",
    kind: "pdf",
    owner: employee.name,
    uploadedAt: "Jun 21",
    sizeLabel: "420 KB"
  },
  {
    id: "doc-002",
    title: "Passport copy",
    kind: "image",
    owner: employee.name,
    uploadedAt: "May 29",
    sizeLabel: "1.1 MB"
  },
  {
    id: "doc-001",
    title: "Employment letter",
    kind: "letter",
    owner: employee.name,
    uploadedAt: "Apr 12",
    sizeLabel: "180 KB"
  }
];

let payslips: PayslipItem[] = [
  {
    id: "pay-003",
    month: "June 2026",
    grossSalary: 5200,
    deductions: 420,
    netSalary: 4780,
    visible: true
  },
  {
    id: "pay-002",
    month: "May 2026",
    grossSalary: 5200,
    deductions: 410,
    netSalary: 4790,
    visible: true
  },
  {
    id: "pay-001",
    month: "April 2026",
    grossSalary: 5200,
    deductions: 400,
    netSalary: 4800,
    visible: true
  }
];

let companyAnnouncements: AnnouncementItem[] = [
  {
    id: "company-ann-002",
    title: "Hybrid policy refresh",
    body: "You can request up to two remote days each week with manager approval.",
    createdAt: "Today",
    read: false
  },
  {
    id: "company-ann-001",
    title: "Payroll window closes",
    body: "Please submit payroll corrections before Wednesday at 12:00.",
    createdAt: "Yesterday",
    read: true
  }
];

let tasks: TaskItem[] = [
  {
    id: "task-002",
    title: "Upload signed handbook",
    description: "Add the latest signed handbook under employee documents.",
    assignedBy: "Maya Ellis",
    dueDate: "Jul 4",
    status: "pending"
  },
  {
    id: "task-001",
    title: "Review onboarding checklist",
    description: "Confirm the new starter checklist is complete.",
    assignedBy: "Omar Haddad",
    dueDate: "Jul 2",
    status: "in_progress"
  }
];

const leaveBalances = [
  { type: "Annual" as const, available: 14, used: 6, unit: "days" as const },
  { type: "Sick" as const, available: 8, used: 1, unit: "days" as const },
  { type: "Remote" as const, available: 9, used: 3, unit: "days" as const },
  { type: "Emergency" as const, available: 3, used: 0, unit: "days" as const }
];

const requestTypeLabels: Record<RequestType, string> = {
  leave: "Leave",
  hr_letter: "HR letter",
  expense: "Expense",
  overtime: "Overtime",
  work_from_home: "Work from home",
  general: "General HR"
};

type ApiEnvelope<T> = {
  data?: T;
  error?: string;
};

type ApiUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  employeeId?: string;
};

type ApiEmployeeProfile = {
  id: string;
  fullName: string;
  jobTitle: string;
  departmentName: string;
  managerName?: string;
  email: string;
  phone: string;
  location: string;
  emergencyContact: Employee["emergencyContact"];
};

type ApiAttendanceRecord = {
  id: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: "PRESENT" | "LATE" | "ABSENT" | "CHECKED_IN" | "CHECKED_OUT";
  locationLabel?: string;
};

type ApiLeaveRequest = {
  id: string;
  leaveTypeCode: "ANNUAL" | "SICK" | "UNPAID";
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
  employeeName: string;
  createdAt: string;
};

type ApiPayslip = {
  id: string;
  month: string;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  visibleToEmployee: boolean;
};

type ApiAnnouncement = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
};

type ApiTask = {
  id: string;
  title: string;
  description: string;
  assignedByName: string;
  dueDate: string;
  status: "PENDING" | "IN_PROGRESS" | "DONE";
};

type ApiNotification = {
  id: string;
  type: "LEAVE" | "ANNOUNCEMENT" | "ATTENDANCE" | "TASK" | "PAYSLIP";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
};

async function apiRequest<T>(
  path: string,
  options: {
    method?: string;
    body?: unknown;
    token?: string;
  } = {}
) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new Error("API URL is not configured.");
  }

  const token = options.token ?? (await getSession())?.token;
  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? "GET",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = (await response.json().catch(() => ({}))) as ApiEnvelope<T>;
  if (!response.ok || payload.data === undefined) {
    throw new Error(payload.error ?? "NOVA HR Lite API request failed.");
  }

  return payload.data;
}

async function apiFirst<T>(operation: () => Promise<T>, fallback: () => Promise<T> | T) {
  if (!getApiBaseUrl()) {
    return fallback();
  }

  try {
    return await operation();
  } catch (error) {
    console.warn("Using mobile demo data because the configured API request failed.", error);
    return fallback();
  }
}

async function requireMobileSession() {
  const session = await getSession();
  if (!session) {
    throw new Error("Sign in before continuing.");
  }
  return session;
}

function formatShortDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
  }).format(date);
}

function calculateHours(record: ApiAttendanceRecord) {
  if (!record.checkIn || !record.checkOut) {
    return 0;
  }

  const start = new Date(`${record.date}T${record.checkIn}:00`);
  const end = new Date(`${record.date}T${record.checkOut}:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }

  return Math.max(0, Math.round(((end.getTime() - start.getTime()) / 3_600_000) * 10) / 10);
}

function mapEmployee(profile: ApiEmployeeProfile): Employee {
  return {
    id: profile.id,
    name: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    role: profile.jobTitle,
    department: profile.departmentName,
    manager: profile.managerName ?? "Not assigned",
    location: profile.location,
    avatarColor: "#2563EB",
    emergencyContact: profile.emergencyContact
  };
}

function mapAttendanceRecord(record: ApiAttendanceRecord): AttendanceRecord {
  return {
    id: record.id,
    date: formatShortDate(record.date),
    checkIn: record.checkIn ?? null,
    checkOut: record.checkOut ?? null,
    hours: calculateHours(record),
    status: record.status === "ABSENT" ? "missed" : record.status === "CHECKED_IN" ? "active" : "complete",
    locationLabel: record.locationLabel ?? "Not provided"
  };
}

function mapLeaveRequest(request: ApiLeaveRequest): HRRequest {
  const statusMap = {
    PENDING: "pending",
    APPROVED: "approved",
    REJECTED: "rejected",
    CANCELLED: "cancelled"
  } satisfies Record<ApiLeaveRequest["status"], RequestStatus>;

  return {
    id: request.id,
    type: "leave",
    title: `${request.leaveTypeCode.toLowerCase()} leave`,
    description: request.reason,
    createdAt: formatShortDate(request.createdAt),
    status: statusMap[request.status],
    employeeName: request.employeeName,
    meta: {
      days: request.days,
      fromDate: request.startDate,
      toDate: request.endDate
    }
  };
}

function mapTaskStatus(status: ApiTask["status"]): TaskStatus {
  return status.toLowerCase() as TaskStatus;
}

function mapNotificationKind(type: ApiNotification["type"]): NotificationKind {
  if (type === "LEAVE") return "approval";
  if (type === "ANNOUNCEMENT") return "announcement";
  if (type === "ATTENDANCE") return "attendance";
  return "document";
}

function wait<T>(value: T, ms = 250): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

export function getConfiguredApiUrl() {
  return getApiBaseUrl();
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}`;
}

function nowTime() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

function todayLabel() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(new Date());
}

export function getRequestTypeLabel(type: RequestType) {
  return requestTypeLabels[type];
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail.includes("@") || password.trim().length < 6) {
    throw new Error("Enter a valid email and a password with at least 6 characters.");
  }

  return apiFirst(
    async () => {
      const result = await apiRequest<{ token: string; user: ApiUser }>("/auth/login", {
        method: "POST",
        body: {
          email: normalizedEmail,
          password
        }
      });
      if (!result.user.employeeId) {
        throw new Error("Your account is not linked to an employee profile.");
      }

      const profile = await apiRequest<ApiEmployeeProfile>(`/employees/${result.user.employeeId}`, {
        token: result.token
      });
      return {
        token: result.token,
        employee: mapEmployee(profile)
      };
    },
    () =>
      wait({
        token: `nova-token-${Date.now()}`,
        employee
      })
  );
}

export async function requestPasswordReset(email: string) {
  if (!email.trim().includes("@")) {
    throw new Error("Enter the email connected to your account.");
  }

  return wait({ ok: true });
}

export async function getDashboard(): Promise<DashboardSummary> {
  return apiFirst(
    async () => {
      const session = await requireMobileSession();
      const [profile, attendanceRows, leaveRows, notificationRows, announcementRows] = await Promise.all([
        apiRequest<ApiEmployeeProfile>(`/employees/${session.employee.id}`),
        apiRequest<ApiAttendanceRecord[]>(`/attendance/history?employeeId=${session.employee.id}`),
        apiRequest<ApiLeaveRequest[]>("/leaves"),
        apiRequest<ApiNotification[]>("/notifications"),
        apiRequest<ApiAnnouncement[]>("/announcements")
      ]);
      const attendance = attendanceRows.map(mapAttendanceRecord);
      const activeRecord = attendance.find((record) => record.status === "active") ?? null;
      const latestRecord = activeRecord ?? attendance[0] ?? null;
      const todayStatus: AttendanceStatus = activeRecord
        ? "checked_in"
        : latestRecord?.checkOut
          ? "checked_out"
          : "not_started";

      return {
        employee: mapEmployee(profile),
        todayStatus: {
          label:
            todayStatus === "checked_in"
              ? "Checked in"
              : todayStatus === "checked_out"
                ? "Day complete"
                : "Not checked in",
          detail:
            todayStatus === "checked_in"
              ? `Started at ${activeRecord?.checkIn ?? "09:00"}`
              : todayStatus === "checked_out"
                ? `Finished at ${latestRecord?.checkOut ?? "17:00"}`
                : "Ready when you arrive",
          status: todayStatus
        },
        attendanceSummary: {
          workedHours: latestRecord?.hours ?? 0,
          expectedHours: 8,
          weekProgress: Math.min(100, Math.round(((latestRecord?.hours ?? 0) / 8) * 100))
        },
        leaveBalances,
        pendingApprovals: approvals.filter((item) => item.status === "pending").length,
        openRequests: leaveRows.filter((item) => item.status === "PENDING").length,
        unreadNotifications: notificationRows.filter((item) => !item.read).length,
        announcements: announcementRows.slice(0, 3).map((item) => ({
          id: item.id,
          title: item.title,
          message: item.body,
          publishedAt: formatShortDate(item.createdAt)
        }))
      };
    },
    async () => {
      const activeRecord = attendanceState.currentRecord;
      const workedHours = activeRecord?.hours ?? 5.75;
      const unreadNotifications = notifications.filter((item) => !item.read).length;
      const pendingApprovals = approvals.filter((item) => item.status === "pending").length;
      const openRequests = requests.filter((item) => item.status === "pending").length;

      return wait({
        employee,
        todayStatus: {
          label:
            attendanceState.todayStatus === "checked_in"
              ? "Checked in"
              : attendanceState.todayStatus === "checked_out"
                ? "Day complete"
                : "Not checked in",
          detail:
            attendanceState.todayStatus === "checked_in"
              ? `Started at ${activeRecord?.checkIn ?? "09:00"}`
              : attendanceState.todayStatus === "checked_out"
                ? `Finished at ${activeRecord?.checkOut ?? "17:00"}`
                : "Ready when you arrive",
          status: attendanceState.todayStatus
        },
        attendanceSummary: {
          workedHours,
          expectedHours: 8,
          weekProgress: 72
        },
        leaveBalances,
        pendingApprovals,
        openRequests,
        unreadNotifications,
        announcements
      });
    }
  );
}

export async function getAttendance(): Promise<AttendanceState> {
  return apiFirst(
    async () => {
      const session = await requireMobileSession();
      const rows = await apiRequest<ApiAttendanceRecord[]>(`/attendance/history?employeeId=${session.employee.id}`);
      const history = rows.map(mapAttendanceRecord);
      const currentRecord = history.find((record) => record.status === "active") ?? history[0] ?? null;
      return {
        todayStatus: currentRecord?.status === "active" ? "checked_in" : currentRecord?.checkOut ? "checked_out" : "not_started",
        currentRecord,
        history
      };
    },
    () =>
      wait({
        todayStatus: attendanceState.todayStatus,
        currentRecord: attendanceState.currentRecord,
        history: attendanceState.history
      })
  );
}

export async function checkIn(locationLabel: string, selfieUri?: string): Promise<AttendanceState> {
  if (getApiBaseUrl()) {
    return apiFirst(
      async () => {
        const session = await requireMobileSession();
        await apiRequest<ApiAttendanceRecord>("/attendance/check-in", {
          method: "POST",
          body: {
            employeeId: session.employee.id,
            locationLabel,
            notes: selfieUri ? "Selfie captured on mobile." : undefined
          }
        });
        return getAttendance();
      },
      () => checkInDemo(locationLabel, selfieUri)
    );
  }

  return checkInDemo(locationLabel, selfieUri);
}

async function checkInDemo(locationLabel: string, selfieUri?: string): Promise<AttendanceState> {
  if (attendanceState.todayStatus === "checked_in") {
    throw new Error("You are already checked in.");
  }

  const record: AttendanceRecord = {
    id: makeId("att"),
    date: todayLabel(),
    checkIn: nowTime(),
    checkOut: null,
    hours: 0,
    status: "active",
    locationLabel,
    selfieUri
  };

  attendanceState = {
    todayStatus: "checked_in",
    currentRecord: record,
    history: [record, ...attendanceState.history.filter((item) => item.date !== record.date)]
  };

  notifications = [
    {
      id: makeId("note"),
      kind: "attendance",
      title: "Checked in",
      message: `Attendance started from ${locationLabel}.`,
      createdAt: "Just now",
      read: false
    },
    ...notifications
  ];

  return getAttendance();
}

export async function checkOut(): Promise<AttendanceState> {
  if (getApiBaseUrl()) {
    return apiFirst(
      async () => {
        const session = await requireMobileSession();
        await apiRequest<ApiAttendanceRecord>("/attendance/check-out", {
          method: "POST",
          body: {
            employeeId: session.employee.id
          }
        });
        return getAttendance();
      },
      () => checkOutDemo()
    );
  }

  return checkOutDemo();
}

async function checkOutDemo(): Promise<AttendanceState> {
  const record = attendanceState.currentRecord;
  if (!record || attendanceState.todayStatus !== "checked_in") {
    throw new Error("Check in before checking out.");
  }

  const completed: AttendanceRecord = {
    ...record,
    checkOut: nowTime(),
    hours: 8.1,
    status: "complete"
  };

  attendanceState = {
    todayStatus: "checked_out",
    currentRecord: completed,
    history: [completed, ...attendanceState.history.filter((item) => item.id !== completed.id)]
  };

  return getAttendance();
}

export async function getRequests(): Promise<HRRequest[]> {
  return apiFirst(
    async () => {
      const leaveRows = await apiRequest<ApiLeaveRequest[]>("/leaves");
      return leaveRows.map(mapLeaveRequest);
    },
    () => wait([...requests])
  );
}

export async function getRequestById(requestId: string): Promise<HRRequest | null> {
  const allRequests = await getRequests();
  return allRequests.find((request) => request.id === requestId) ?? null;
}

export async function createRequest(draft: RequestDraft): Promise<HRRequest> {
  if (getApiBaseUrl() && draft.type === "leave") {
    return apiFirst(
      async () => {
        const session = await requireMobileSession();
        const title = draft.title.toLowerCase();
        const leaveTypeCode = title.includes("sick") ? "SICK" : title.includes("unpaid") ? "UNPAID" : "ANNUAL";
        const days = Math.max(1, draft.meta?.days ?? 1);
        const startDate = draft.meta?.fromDate ?? new Date().toISOString().slice(0, 10);
        const end = new Date(startDate);
        end.setDate(end.getDate() + days - 1);
        const leave = await apiRequest<ApiLeaveRequest>("/leaves", {
          method: "POST",
          body: {
            employeeId: session.employee.id,
            leaveTypeCode,
            startDate,
            endDate: draft.meta?.toDate ?? end.toISOString().slice(0, 10),
            reason: draft.description.trim() || draft.title.trim() || "Leave request"
          }
        });
        return mapLeaveRequest(leave);
      },
      () => createRequestDemo(draft)
    );
  }

  return createRequestDemo(draft);
}

async function createRequestDemo(draft: RequestDraft): Promise<HRRequest> {
  if (!draft.title.trim() || !draft.description.trim()) {
    throw new Error("Add a title and a short description.");
  }

  const request: HRRequest = {
    id: makeId("req"),
    type: draft.type,
    title: draft.title.trim(),
    description: draft.description.trim(),
    createdAt: "Just now",
    status: "pending",
    employeeName: employee.name,
    meta: draft.meta
  };

  requests = [request, ...requests];
  approvals = [
    {
      id: makeId("ap"),
      requestId: request.id,
      type: request.type,
      employeeName: request.employeeName,
      department: employee.department,
      submittedAt: "Just now",
      summary: request.description,
      status: "pending"
    },
    ...approvals
  ];

  return wait(request);
}

export async function cancelRequest(requestId: string): Promise<HRRequest> {
  const request = requests.find((item) => item.id === requestId);
  if (!request) {
    throw new Error("Request was not found.");
  }
  if (request.status !== "pending") {
    throw new Error("Only pending requests can be cancelled.");
  }

  const cancelled: HRRequest = { ...request, status: "cancelled" };
  requests = requests.map((item) => (item.id === requestId ? cancelled : item));
  return wait(cancelled);
}

export async function getApprovals(): Promise<ApprovalItem[]> {
  return apiFirst(
    async (): Promise<ApprovalItem[]> => {
      const rows = await apiRequest<ApiLeaveRequest[]>("/leaves");
      return rows.map((item) => ({
        id: item.id,
        requestId: item.id,
        type: "leave",
        employeeName: item.employeeName,
        department: "Team",
        submittedAt: formatShortDate(item.createdAt),
        summary: `${item.leaveTypeCode} leave for ${item.days} day${item.days === 1 ? "" : "s"}.`,
        status: mapLeaveRequest(item).status
      }));
    },
    () => wait([...approvals])
  );
}

export async function decideApproval(
  approvalId: string,
  status: Exclude<RequestStatus, "pending">,
  managerComment: string
): Promise<ApprovalItem> {
  if (getApiBaseUrl()) {
    return apiFirst(
      async () => {
        const leave = await apiRequest<ApiLeaveRequest>(`/leaves/${approvalId}/${status === "approved" ? "approve" : "reject"}`, {
          method: "POST",
          body:
            status === "rejected"
              ? {
                  rejectionReason: managerComment.trim() || "Rejected by manager."
                }
              : undefined
        });
        return {
          id: leave.id,
          requestId: leave.id,
          type: "leave",
          employeeName: leave.employeeName,
          department: "Team",
          submittedAt: formatShortDate(leave.createdAt),
          summary: `${leave.leaveTypeCode} leave for ${leave.days} day${leave.days === 1 ? "" : "s"}.`,
          status: mapLeaveRequest(leave).status,
          managerComment: managerComment.trim() || (status === "approved" ? "Approved." : "Rejected.")
        };
      },
      () => decideApprovalDemo(approvalId, status, managerComment)
    );
  }

  return decideApprovalDemo(approvalId, status, managerComment);
}

async function decideApprovalDemo(
  approvalId: string,
  status: Exclude<RequestStatus, "pending">,
  managerComment: string
): Promise<ApprovalItem> {
  const approval = approvals.find((item) => item.id === approvalId);
  if (!approval) {
    throw new Error("Approval was not found.");
  }

  const updated: ApprovalItem = {
    ...approval,
    status,
    managerComment: managerComment.trim() || (status === "approved" ? "Approved." : "Rejected.")
  };

  approvals = approvals.map((item) => (item.id === approvalId ? updated : item));
  requests = requests.map((item) =>
    item.id === approval.requestId ? { ...item, status } : item
  );
  notifications = [
    {
      id: makeId("note"),
      kind: "approval",
      title: status === "approved" ? "Request approved" : "Request rejected",
      message: `${requestTypeLabels[approval.type]} for ${approval.employeeName} was ${status}.`,
      createdAt: "Just now",
      read: false
    },
    ...notifications
  ];

  return wait(updated);
}

export async function getProfile(): Promise<Employee> {
  return apiFirst(
    async () => {
      const session = await requireMobileSession();
      const profile = await apiRequest<ApiEmployeeProfile>(`/employees/${session.employee.id}`);
      return mapEmployee(profile);
    },
    () => wait(employee)
  );
}

export async function getDirectory(): Promise<Employee[]> {
  return wait([...directory]);
}

export async function getNotifications(): Promise<NotificationItem[]> {
  return apiFirst(
    async () => {
      const rows = await apiRequest<ApiNotification[]>("/notifications");
      return rows.map((item) => ({
        id: item.id,
        kind: mapNotificationKind(item.type),
        title: item.title,
        message: item.body,
        createdAt: formatShortDate(item.createdAt),
        read: item.read
      }));
    },
    () => wait([...notifications])
  );
}

export async function markNotificationRead(notificationId: string): Promise<NotificationItem[]> {
  if (getApiBaseUrl()) {
    return apiFirst(
      async () => {
        await apiRequest<ApiNotification>("/notifications/mark-read", {
          method: "POST",
          body: {
            notificationId
          }
        });
        return getNotifications();
      },
      () => markNotificationReadDemo(notificationId)
    );
  }

  return markNotificationReadDemo(notificationId);
}

async function markNotificationReadDemo(notificationId: string): Promise<NotificationItem[]> {
  notifications = notifications.map((item) =>
    item.id === notificationId ? { ...item, read: true } : item
  );

  return getNotifications();
}

export async function markAllNotificationsRead(): Promise<NotificationItem[]> {
  notifications = notifications.map((item) => ({ ...item, read: true }));
  return getNotifications();
}

export async function getDocuments(): Promise<EmployeeDocument[]> {
  return wait([...documents]);
}

export async function uploadDocument(draft: UploadDraft): Promise<EmployeeDocument> {
  if (!draft.title.trim()) {
    throw new Error("Add a document title.");
  }

  const document: EmployeeDocument = {
    id: makeId("doc"),
    title: draft.title.trim(),
    kind: draft.kind,
    owner: employee.name,
    uploadedAt: "Just now",
    sizeLabel: draft.sizeLabel ?? "New upload",
    uri: draft.uri
  };

  documents = [document, ...documents];
  notifications = [
    {
      id: makeId("note"),
      kind: "document",
      title: "Document uploaded",
      message: `${document.title} is ready for HR review.`,
      createdAt: "Just now",
      read: false
    },
    ...notifications
  ];

  return wait(document);
}

export async function getPayslips(): Promise<PayslipItem[]> {
  return apiFirst(
    async () => {
      const rows = await apiRequest<ApiPayslip[]>("/payslips");
      return rows.map((item) => ({
        id: item.id,
        month: item.month,
        grossSalary: item.grossSalary,
        deductions: item.deductions,
        netSalary: item.netSalary,
        visible: item.visibleToEmployee
      }));
    },
    () => wait([...payslips].filter((payslip) => payslip.visible))
  );
}

export async function getCompanyAnnouncements(): Promise<AnnouncementItem[]> {
  return apiFirst(
    async () => {
      const rows = await apiRequest<ApiAnnouncement[]>("/announcements");
      return rows.map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        createdAt: formatShortDate(item.createdAt),
        read: false
      }));
    },
    () => wait([...companyAnnouncements])
  );
}

export async function markAnnouncementRead(announcementId: string): Promise<AnnouncementItem[]> {
  companyAnnouncements = companyAnnouncements.map((announcement) =>
    announcement.id === announcementId ? { ...announcement, read: true } : announcement
  );
  return getCompanyAnnouncements();
}

export async function getTasks(): Promise<TaskItem[]> {
  return apiFirst(
    async () => {
      const rows = await apiRequest<ApiTask[]>("/tasks");
      return rows.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        assignedBy: item.assignedByName,
        dueDate: formatShortDate(item.dueDate),
        status: mapTaskStatus(item.status)
      }));
    },
    () => wait([...tasks])
  );
}

export async function updateTaskStatus(taskId: string, status: TaskStatus): Promise<TaskItem> {
  if (getApiBaseUrl()) {
    return apiFirst(
      async () => {
        const task = await apiRequest<ApiTask>(`/tasks/${taskId}`, {
          method: "PATCH",
          body: {
            status: status.toUpperCase()
          }
        });
        return {
          id: task.id,
          title: task.title,
          description: task.description,
          assignedBy: task.assignedByName,
          dueDate: formatShortDate(task.dueDate),
          status: mapTaskStatus(task.status)
        };
      },
      () => updateTaskStatusDemo(taskId, status)
    );
  }

  return updateTaskStatusDemo(taskId, status);
}

async function updateTaskStatusDemo(taskId: string, status: TaskStatus): Promise<TaskItem> {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) {
    throw new Error("Task was not found.");
  }

  const updated = { ...task, status };
  tasks = tasks.map((item) => (item.id === taskId ? updated : item));
  return wait(updated);
}

export const requestTypeOptions: { label: string; value: RequestType }[] = Object.entries(
  requestTypeLabels
).map(([value, label]) => ({
  label,
  value: value as RequestType
}));
