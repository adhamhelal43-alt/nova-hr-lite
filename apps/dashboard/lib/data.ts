import bcrypt from "bcryptjs";
import { differenceInCalendarDays, subDays } from "date-fns";
import type { Prisma } from "@prisma/client";
import type {
  Announcement,
  AttendanceRecord,
  AuditLog,
  CompanySettings,
  DashboardAnalytics,
  Department,
  EmployeeInput,
  EmployeeProfile,
  LeaveBalance,
  LeaveRequest,
  LeaveRequestInput,
  LeaveType,
  Notification,
  Payslip,
  Task,
  User,
  UserRole
} from "@nova-hr-lite/shared";
import {
  addAuditLog as addMockAuditLog,
  getAnalytics as getMockAnalytics,
  getStore as getMockStore,
  type Store
} from "@/lib/store";
import { prisma } from "@/lib/prisma";

const demoPasswordHash = "$2b$10$I9GNFBIGPf7f3pBHtnhXmu4F5wi9GOSVFX3Xbb4O.AxbIs8tpcESq";

const userInclude = {
  employeeProfile: {
    select: {
      id: true
    }
  }
} satisfies Prisma.UserInclude;

const employeeInclude = {
  user: true,
  department: true,
  manager: {
    select: {
      id: true,
      fullName: true
    }
  }
} satisfies Prisma.EmployeeProfileInclude;

const departmentInclude = {
  manager: {
    select: {
      id: true,
      fullName: true
    }
  },
  _count: {
    select: {
      employees: true
    }
  }
} satisfies Prisma.DepartmentInclude;

const attendanceInclude = {
  employee: {
    include: {
      department: true
    }
  }
} satisfies Prisma.AttendanceRecordInclude;

const leaveRequestInclude = {
  employee: {
    include: {
      department: true,
      manager: {
        select: {
          id: true,
          fullName: true
        }
      }
    }
  },
  leaveType: true
} satisfies Prisma.LeaveRequestInclude;

const leaveBalanceInclude = {
  leaveType: true
} satisfies Prisma.LeaveBalanceInclude;

const announcementInclude = {
  targetDepartment: true
} satisfies Prisma.AnnouncementInclude;

const taskInclude = {
  assignee: {
    select: {
      id: true,
      fullName: true
    }
  },
  assignedBy: {
    select: {
      id: true,
      fullName: true
    }
  }
} satisfies Prisma.TaskInclude;

export type AuthUser = User & {
  passwordHash: string;
};

export class RepositoryError extends Error {
  constructor(
    message: string,
    public readonly status = 400
  ) {
    super(message);
  }
}

let warnedAboutFallback = false;

function shouldUseMockOnly() {
  return process.env.NOVA_HR_DATA_SOURCE === "mock";
}

function shouldForcePrisma() {
  return process.env.NOVA_HR_DATA_SOURCE === "prisma";
}

function isDatabaseAvailabilityError(error: unknown) {
  const code =
    typeof error === "object" && error && "code" in error ? String((error as { code?: unknown }).code) : undefined;
  const message = error instanceof Error ? error.message : "";

  return (
    code === "P1000" ||
    code === "P1001" ||
    code === "P1002" ||
    code === "P1003" ||
    code === "P1010" ||
    code === "P1017" ||
    code === "P2021" ||
    message.includes("Can't reach database server") ||
    message.includes("Environment variable not found: DATABASE_URL") ||
    message.includes("Prisma Client could not locate the Query Engine")
  );
}

function canFallback(error: unknown) {
  if (shouldUseMockOnly()) {
    return true;
  }

  if (shouldForcePrisma()) {
    return false;
  }

  if (process.env.NODE_ENV === "production" && process.env.NOVA_HR_ALLOW_MOCK_FALLBACK !== "true") {
    return false;
  }

  return isDatabaseAvailabilityError(error);
}

async function withPrismaFallback<T>(operation: () => Promise<T>, fallback: () => T | Promise<T>) {
  if (shouldUseMockOnly()) {
    return fallback();
  }

  try {
    return await operation();
  } catch (error) {
    if (!canFallback(error)) {
      throw error;
    }

    if (!warnedAboutFallback) {
      warnedAboutFallback = true;
      console.warn("NOVA HR Lite is using demo data because Prisma/PostgreSQL is unavailable.");
    }

    return fallback();
  }
}

export function getRepositoryErrorStatus(error: unknown) {
  return error instanceof RepositoryError ? error.status : 400;
}

function optional(value?: string | null) {
  return value?.trim() ? value.trim() : undefined;
}

function optionalOrNull(value?: string | null) {
  return value?.trim() ? value.trim() : null;
}

function toDateOnly(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toTimeOnly(date?: Date | null) {
  if (!date) {
    return undefined;
  }

  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function parseDateTime(date: string, time?: string | null) {
  if (!time) {
    return undefined;
  }

  return new Date(`${date}T${time}:00`);
}

function mapUser(user: Prisma.UserGetPayload<{ include: typeof userInclude }>): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
    status: user.status,
    preferredLanguage: user.preferredLanguage === "ar" ? "ar" : "en",
    employeeId: user.employeeProfile?.id
  };
}

function mapAuthUser(user: Prisma.UserGetPayload<{ include: typeof userInclude }>): AuthUser {
  return {
    ...mapUser(user),
    passwordHash: user.passwordHash
  };
}

function mapEmployee(employee: Prisma.EmployeeProfileGetPayload<{ include: typeof employeeInclude }>): EmployeeProfile {
  return {
    id: employee.id,
    userId: employee.userId,
    employeeNo: employee.employeeNo,
    fullName: employee.fullName,
    jobTitle: employee.jobTitle,
    departmentId: employee.departmentId,
    departmentName: employee.department.name,
    managerId: employee.managerId ?? undefined,
    managerName: employee.manager?.fullName,
    email: employee.user.email,
    phone: employee.phone,
    location: employee.location,
    salaryMonthly: Number(employee.salaryMonthly),
    status: employee.status,
    startDate: toDateOnly(employee.startDate),
    emergencyContact: {
      name: employee.emergencyName,
      relation: employee.emergencyRelation,
      phone: employee.emergencyPhone
    },
    documents: employee.documents
  };
}

function mapDepartment(department: Prisma.DepartmentGetPayload<{ include: typeof departmentInclude }>): Department {
  return {
    id: department.id,
    name: department.name,
    managerId: department.managerId ?? undefined,
    employeeCount: department._count.employees
  };
}

function mapAttendance(record: Prisma.AttendanceRecordGetPayload<{ include: typeof attendanceInclude }>): AttendanceRecord {
  return {
    id: record.id,
    employeeId: record.employeeId,
    employeeName: record.employee.fullName,
    departmentName: record.employee.department.name,
    date: toDateOnly(record.date),
    checkIn: toTimeOnly(record.checkIn),
    checkOut: toTimeOnly(record.checkOut),
    status: record.status,
    notes: record.notes ?? undefined,
    locationLabel: record.locationLabel ?? undefined
  };
}

function mapLeaveType(leaveType: Prisma.LeaveTypeGetPayload<Record<string, never>>): LeaveType {
  return {
    id: leaveType.id,
    code: leaveType.code,
    name: leaveType.name,
    annualAllowance: leaveType.annualAllowance,
    requiresAttachment: leaveType.requiresAttachment
  };
}

function mapLeaveBalance(balance: Prisma.LeaveBalanceGetPayload<{ include: typeof leaveBalanceInclude }>): LeaveBalance {
  return {
    id: balance.id,
    employeeId: balance.employeeId,
    leaveTypeCode: balance.leaveType.code,
    total: balance.total,
    used: balance.used,
    remaining: balance.remaining
  };
}

function mapLeaveRequest(request: Prisma.LeaveRequestGetPayload<{ include: typeof leaveRequestInclude }>): LeaveRequest {
  return {
    id: request.id,
    employeeId: request.employeeId,
    employeeName: request.employee.fullName,
    departmentName: request.employee.department.name,
    leaveTypeCode: request.leaveType.code,
    startDate: toDateOnly(request.startDate),
    endDate: toDateOnly(request.endDate),
    days: request.days,
    reason: request.reason,
    attachmentName: request.attachmentName ?? undefined,
    status: request.status,
    managerId: request.employee.managerId ?? undefined,
    managerName: request.employee.manager?.fullName,
    rejectionReason: request.rejectionReason ?? undefined,
    createdAt: request.createdAt.toISOString()
  };
}

function mapPayslip(payslip: Prisma.PayslipGetPayload<Record<string, never>>): Payslip {
  return {
    id: payslip.id,
    employeeId: payslip.employeeId,
    month: payslip.month,
    grossSalary: Number(payslip.grossSalary),
    deductions: Number(payslip.deductions),
    netSalary: Number(payslip.netSalary),
    pdfUrl: payslip.pdfUrl ?? undefined,
    visibleToEmployee: payslip.visibleToEmployee
  };
}

function mapAnnouncement(announcement: Prisma.AnnouncementGetPayload<{ include: typeof announcementInclude }>): Announcement {
  return {
    id: announcement.id,
    title: announcement.title,
    body: announcement.body,
    targetDepartmentId: announcement.targetDepartmentId ?? undefined,
    targetLabel: announcement.targetDepartment?.name ?? "All employees",
    published: announcement.published,
    readCount: announcement.readCount,
    createdAt: announcement.createdAt.toISOString()
  };
}

function mapTask(task: Prisma.TaskGetPayload<{ include: typeof taskInclude }>): Task {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    assigneeId: task.assigneeId,
    assigneeName: task.assignee.fullName,
    assignedByName: task.assignedBy.fullName,
    dueDate: toDateOnly(task.dueDate),
    status: task.status
  };
}

function mapNotification(notification: Prisma.NotificationGetPayload<Record<string, never>>): Notification {
  return {
    id: notification.id,
    userId: notification.userId,
    type: notification.type,
    title: notification.title,
    body: notification.body,
    read: notification.read,
    createdAt: notification.createdAt.toISOString()
  };
}

function mapCompanySettings(settings: Prisma.CompanySettingsGetPayload<Record<string, never>>): CompanySettings {
  return {
    id: settings.id,
    companyName: settings.companyName,
    logoUrl: settings.logoUrl ?? undefined,
    workingDays: settings.workingDays,
    workingHoursStart: settings.workingHoursStart,
    workingHoursEnd: settings.workingHoursEnd,
    defaultLanguage: settings.defaultLanguage === "ar" ? "ar" : "en",
    attendancePolicy: settings.attendancePolicy,
    leavePolicy: settings.leavePolicy
  };
}

function mapAuditLog(auditLog: Prisma.AuditLogGetPayload<Record<string, never>>): AuditLog {
  return {
    id: auditLog.id,
    actorId: auditLog.actorId,
    action: auditLog.action,
    entityType: auditLog.entityType,
    entityId: auditLog.entityId,
    createdAt: auditLog.createdAt.toISOString()
  };
}

async function writeAuditLog(actorId: string, action: string, entityType: string, entityId: string) {
  await prisma.auditLog.create({
    data: {
      actorId,
      action,
      entityType,
      entityId
    }
  });
}

function defaultEmployeePassword() {
  const value = process.env.NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD?.trim();
  if (value) {
    return value;
  }

  throw new RepositoryError("NOVA_HR_DEFAULT_EMPLOYEE_PASSWORD must be set before adding employees.", 500);
}

export async function getUserByEmail(email: string) {
  return withPrismaFallback(
    async () => {
      const user = await prisma.user.findUnique({
        where: {
          email: email.toLowerCase()
        },
        include: userInclude
      });

      return user ? mapAuthUser(user) : null;
    },
    () => {
      const user = getMockStore().users.find((item) => item.email.toLowerCase() === email.toLowerCase());
      return user ? { ...user, passwordHash: demoPasswordHash } : null;
    }
  );
}

export async function getUserById(id: string) {
  return withPrismaFallback(
    async () => {
      const user = await prisma.user.findUnique({
        where: {
          id
        },
        include: userInclude
      });

      return user ? mapAuthUser(user) : null;
    },
    () => {
      const user = getMockStore().users.find((item) => item.id === id);
      return user ? { ...user, passwordHash: demoPasswordHash } : null;
    }
  );
}

export async function getEmployees() {
  return withPrismaFallback(
    async () => {
      const employees = await prisma.employeeProfile.findMany({
        include: employeeInclude,
        orderBy: {
          fullName: "asc"
        }
      });

      return employees.map(mapEmployee);
    },
    () => getMockStore().employees
  );
}

export async function getEmployeeById(id: string) {
  return withPrismaFallback(
    async () => {
      const employee = await prisma.employeeProfile.findUnique({
        where: {
          id
        },
        include: employeeInclude
      });

      return employee ? mapEmployee(employee) : null;
    },
    () => getMockStore().employees.find((item) => item.id === id) ?? null
  );
}

export async function createEmployee(input: EmployeeInput, actorId: string) {
  return withPrismaFallback(
    async () => {
      const passwordHash = await bcrypt.hash(defaultEmployeePassword(), 10);
      const department = await prisma.department.findUnique({
        where: {
          id: input.departmentId
        }
      });
      if (!department) {
        throw new RepositoryError("Department was not found.", 404);
      }

      const employee = await prisma.$transaction(async (tx) => {
        const employeeCount = await tx.employeeProfile.count();
        const user = await tx.user.create({
          data: {
            email: input.email.toLowerCase(),
            name: input.fullName,
            role: "EMPLOYEE",
            status: "ACTIVE",
            preferredLanguage: "en",
            passwordHash
          }
        });
        const created = await tx.employeeProfile.create({
          data: {
            userId: user.id,
            employeeNo: `NOVA-${String(employeeCount + 1).padStart(4, "0")}`,
            fullName: input.fullName,
            jobTitle: input.jobTitle,
            departmentId: input.departmentId,
            managerId: optional(input.managerId),
            phone: input.phone,
            location: "HQ",
            salaryMonthly: input.salaryMonthly,
            status: "ACTIVE",
            startDate: new Date(input.startDate),
            emergencyName: "Not provided",
            emergencyRelation: "Contact",
            emergencyPhone: input.phone,
            documents: []
          },
          include: employeeInclude
        });

        const leaveTypes = await tx.leaveType.findMany();
        if (leaveTypes.length) {
          await tx.leaveBalance.createMany({
            data: leaveTypes.map((leaveType) => ({
              employeeId: created.id,
              leaveTypeId: leaveType.id,
              total: leaveType.annualAllowance,
              used: 0,
              remaining: leaveType.annualAllowance
            }))
          });
        }

        await tx.auditLog.create({
          data: {
            actorId,
            action: "Created employee",
            entityType: "EmployeeProfile",
            entityId: created.id
          }
        });

        return created;
      });

      return mapEmployee(employee);
    },
    () => {
      const store = getMockStore();
      const department = store.departments.find((item) => item.id === input.departmentId);
      if (!department) {
        throw new RepositoryError("Department was not found.", 404);
      }

      const employee: EmployeeProfile = {
        id: `emp-${Date.now().toString(36)}`,
        userId: `user-${Date.now().toString(36)}`,
        employeeNo: `NOVA-${String(store.employees.length + 1).padStart(4, "0")}`,
        fullName: input.fullName,
        jobTitle: input.jobTitle,
        departmentId: department.id,
        departmentName: department.name,
        managerId: optional(input.managerId),
        managerName: store.employees.find((item) => item.id === input.managerId)?.fullName,
        email: input.email,
        phone: input.phone,
        location: "HQ",
        salaryMonthly: input.salaryMonthly,
        status: "ACTIVE",
        startDate: input.startDate,
        emergencyContact: { name: "Not provided", relation: "Contact", phone: input.phone },
        documents: []
      };
      store.employees.unshift(employee);
      addMockAuditLog(actorId, "Created employee", "EmployeeProfile", employee.id);
      return employee;
    }
  );
}

export async function updateEmployee(id: string, input: Partial<EmployeeInput>, actorId: string) {
  return withPrismaFallback(
    async () => {
      const existing = await prisma.employeeProfile.findUnique({
        where: {
          id
        }
      });
      if (!existing) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      if (input.departmentId) {
        const department = await prisma.department.findUnique({
          where: {
            id: input.departmentId
          }
        });
        if (!department) {
          throw new RepositoryError("Department was not found.", 404);
        }
      }

      const employee = await prisma.$transaction(async (tx) => {
        if (input.fullName || input.email) {
          await tx.user.update({
            where: {
              id: existing.userId
            },
            data: {
              name: input.fullName,
              email: input.email?.toLowerCase()
            }
          });
        }

        const updated = await tx.employeeProfile.update({
          where: {
            id
          },
          data: {
            fullName: input.fullName,
            jobTitle: input.jobTitle,
            departmentId: input.departmentId,
            managerId: input.managerId === undefined ? undefined : optionalOrNull(input.managerId),
            phone: input.phone,
            salaryMonthly: input.salaryMonthly,
            startDate: input.startDate ? new Date(input.startDate) : undefined
          },
          include: employeeInclude
        });

        await tx.auditLog.create({
          data: {
            actorId,
            action: "Updated employee",
            entityType: "EmployeeProfile",
            entityId: id
          }
        });

        return updated;
      });

      return mapEmployee(employee);
    },
    () => {
      const store = getMockStore();
      const employee = store.employees.find((item) => item.id === id);
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const department = input.departmentId
        ? store.departments.find((item) => item.id === input.departmentId)
        : undefined;
      Object.assign(employee, {
        ...input,
        departmentName: department?.name ?? employee.departmentName,
        managerName:
          input.managerId === undefined
            ? employee.managerName
            : store.employees.find((item) => item.id === input.managerId)?.fullName
      });
      addMockAuditLog(actorId, "Updated employee", "EmployeeProfile", id);
      return employee;
    }
  );
}

export async function disableEmployee(id: string, actorId: string) {
  return withPrismaFallback(
    async () => {
      const existing = await prisma.employeeProfile.findUnique({
        where: {
          id
        }
      });
      if (!existing) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const employee = await prisma.$transaction(async (tx) => {
        await tx.user.update({
          where: {
            id: existing.userId
          },
          data: {
            status: "DISABLED"
          }
        });
        const updated = await tx.employeeProfile.update({
          where: {
            id
          },
          data: {
            status: "DISABLED"
          },
          include: employeeInclude
        });
        await tx.auditLog.create({
          data: {
            actorId,
            action: "Disabled employee",
            entityType: "EmployeeProfile",
            entityId: id
          }
        });
        return updated;
      });

      return mapEmployee(employee);
    },
    () => {
      const employee = getMockStore().employees.find((item) => item.id === id);
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }
      employee.status = "DISABLED";
      addMockAuditLog(actorId, "Disabled employee", "EmployeeProfile", id);
      return employee;
    }
  );
}

export async function getDepartments() {
  return withPrismaFallback(
    async () => {
      const departments = await prisma.department.findMany({
        include: departmentInclude,
        orderBy: {
          name: "asc"
        }
      });
      return departments.map(mapDepartment);
    },
    () => getMockStore().departments
  );
}

export async function createDepartment(input: { name: string; managerId?: string }, actorId: string) {
  return withPrismaFallback(
    async () => {
      const department = await prisma.department.create({
        data: {
          name: input.name,
          managerId: optional(input.managerId)
        },
        include: departmentInclude
      });
      await writeAuditLog(actorId, "Created department", "Department", department.id);
      return mapDepartment(department);
    },
    () => {
      const department: Department = {
        id: `dept-${Date.now().toString(36)}`,
        name: input.name,
        managerId: optional(input.managerId),
        employeeCount: 0
      };
      getMockStore().departments.unshift(department);
      addMockAuditLog(actorId, "Created department", "Department", department.id);
      return department;
    }
  );
}

export async function updateDepartment(id: string, input: { name?: string; managerId?: string }, actorId: string) {
  return withPrismaFallback(
    async () => {
      const department = await prisma.department.update({
        where: {
          id
        },
        data: {
          name: input.name,
          managerId: input.managerId === undefined ? undefined : optionalOrNull(input.managerId)
        },
        include: departmentInclude
      });
      await writeAuditLog(actorId, "Updated department", "Department", id);
      return mapDepartment(department);
    },
    () => {
      const department = getMockStore().departments.find((item) => item.id === id);
      if (!department) {
        throw new RepositoryError("Department was not found.", 404);
      }
      Object.assign(department, input);
      addMockAuditLog(actorId, "Updated department", "Department", id);
      return department;
    }
  );
}

export async function getAttendanceRecords(employeeId?: string | null) {
  return withPrismaFallback(
    async () => {
      const records = await prisma.attendanceRecord.findMany({
        where: employeeId
          ? {
              employeeId
            }
          : undefined,
        include: attendanceInclude,
        orderBy: [{ date: "desc" }, { createdAt: "desc" }]
      });
      return records.map(mapAttendance);
    },
    () => {
      const records = employeeId
        ? getMockStore().attendanceRecords.filter((item) => item.employeeId === employeeId)
        : getMockStore().attendanceRecords;
      return records;
    }
  );
}

export async function createAttendanceCorrection(
  input: {
    employeeId: string;
    date: string;
    checkIn?: string;
    checkOut?: string;
    status: AttendanceRecord["status"];
    notes?: string;
  },
  actorId: string
) {
  return withPrismaFallback(
    async () => {
      const employee = await prisma.employeeProfile.findUnique({
        where: {
          id: input.employeeId
        }
      });
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const record = await prisma.attendanceRecord.create({
        data: {
          employeeId: input.employeeId,
          date: new Date(input.date),
          checkIn: parseDateTime(input.date, input.checkIn),
          checkOut: parseDateTime(input.date, input.checkOut),
          status: input.status,
          notes: input.notes
        },
        include: attendanceInclude
      });
      await writeAuditLog(actorId, "Created manual attendance correction", "AttendanceRecord", record.id);
      return mapAttendance(record);
    },
    () => {
      const store = getMockStore();
      const employee = store.employees.find((item) => item.id === input.employeeId);
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const record: AttendanceRecord = {
        id: `att-${Date.now().toString(36)}`,
        employeeId: employee.id,
        employeeName: employee.fullName,
        departmentName: employee.departmentName,
        date: input.date,
        checkIn: input.checkIn,
        checkOut: input.checkOut,
        status: input.status,
        notes: input.notes
      };
      store.attendanceRecords.unshift(record);
      addMockAuditLog(actorId, "Created manual attendance correction", "AttendanceRecord", record.id);
      return record;
    }
  );
}

export async function checkInEmployee(
  input: {
    employeeId: string;
    notes?: string;
    locationLabel?: string;
  },
  actorId: string
) {
  return withPrismaFallback(
    async () => {
      const employee = await prisma.employeeProfile.findUnique({
        where: {
          id: input.employeeId
        }
      });
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const now = new Date();
      const today = toDateOnly(now);
      const activeRecord = await prisma.attendanceRecord.findFirst({
        where: {
          employeeId: input.employeeId,
          status: "CHECKED_IN",
          date: new Date(today)
        }
      });
      if (activeRecord) {
        throw new RepositoryError("You are already checked in.", 409);
      }

      const record = await prisma.attendanceRecord.create({
        data: {
          employeeId: input.employeeId,
          date: new Date(today),
          checkIn: now,
          status: "CHECKED_IN",
          notes: input.notes,
          locationLabel: input.locationLabel
        },
        include: attendanceInclude
      });
      await writeAuditLog(actorId, "Checked in", "AttendanceRecord", record.id);
      return mapAttendance(record);
    },
    () => {
      const store = getMockStore();
      const employee = store.employees.find((item) => item.id === input.employeeId);
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const now = new Date();
      const record: AttendanceRecord = {
        id: `att-${Date.now().toString(36)}`,
        employeeId: employee.id,
        employeeName: employee.fullName,
        departmentName: employee.departmentName,
        date: toDateOnly(now),
        checkIn: toTimeOnly(now),
        status: "CHECKED_IN",
        notes: input.notes,
        locationLabel: input.locationLabel
      };
      store.attendanceRecords.unshift(record);
      addMockAuditLog(actorId, "Checked in", "AttendanceRecord", record.id);
      return record;
    }
  );
}

export async function checkOutEmployee(employeeId: string, actorId: string) {
  return withPrismaFallback(
    async () => {
      const record = await prisma.attendanceRecord.findFirst({
        where: {
          employeeId,
          status: "CHECKED_IN"
        },
        orderBy: {
          createdAt: "desc"
        }
      });
      if (!record) {
        throw new RepositoryError("No active check-in was found.", 404);
      }

      const updated = await prisma.attendanceRecord.update({
        where: {
          id: record.id
        },
        data: {
          checkOut: new Date(),
          status: "CHECKED_OUT"
        },
        include: attendanceInclude
      });
      await writeAuditLog(actorId, "Checked out", "AttendanceRecord", updated.id);
      return mapAttendance(updated);
    },
    () => {
      const record = getMockStore().attendanceRecords.find(
        (item) => item.employeeId === employeeId && item.status === "CHECKED_IN"
      );
      if (!record) {
        throw new RepositoryError("No active check-in was found.", 404);
      }
      record.checkOut = toTimeOnly(new Date());
      record.status = "CHECKED_OUT";
      addMockAuditLog(actorId, "Checked out", "AttendanceRecord", record.id);
      return record;
    }
  );
}

export async function getLeaveRequests() {
  return withPrismaFallback(
    async () => {
      const requests = await prisma.leaveRequest.findMany({
        include: leaveRequestInclude,
        orderBy: {
          createdAt: "desc"
        }
      });
      return requests.map(mapLeaveRequest);
    },
    () => getMockStore().leaveRequests
  );
}

export async function createLeaveRequest(input: LeaveRequestInput, actorId: string) {
  return withPrismaFallback(
    async () => {
      const employee = await prisma.employeeProfile.findUnique({
        where: {
          id: input.employeeId
        }
      });
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const leaveType = await prisma.leaveType.findUnique({
        where: {
          code: input.leaveTypeCode
        }
      });
      if (!leaveType) {
        throw new RepositoryError("Leave type was not found.", 404);
      }

      const days = Math.max(1, differenceInCalendarDays(new Date(input.endDate), new Date(input.startDate)) + 1);
      const leave = await prisma.leaveRequest.create({
        data: {
          employeeId: input.employeeId,
          leaveTypeId: leaveType.id,
          startDate: new Date(input.startDate),
          endDate: new Date(input.endDate),
          days,
          reason: input.reason,
          attachmentName: input.attachmentName,
          status: "PENDING"
        },
        include: leaveRequestInclude
      });
      await writeAuditLog(actorId, "Created leave request", "LeaveRequest", leave.id);
      return mapLeaveRequest(leave);
    },
    () => {
      const store = getMockStore();
      const employee = store.employees.find((item) => item.id === input.employeeId);
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const days = Math.max(1, differenceInCalendarDays(new Date(input.endDate), new Date(input.startDate)) + 1);
      const leave: LeaveRequest = {
        id: `leave-${Date.now().toString(36)}`,
        employeeId: employee.id,
        employeeName: employee.fullName,
        departmentName: employee.departmentName,
        leaveTypeCode: input.leaveTypeCode,
        startDate: input.startDate,
        endDate: input.endDate,
        days,
        reason: input.reason,
        attachmentName: input.attachmentName,
        status: "PENDING",
        managerId: employee.managerId,
        managerName: employee.managerName,
        createdAt: new Date().toISOString()
      };
      store.leaveRequests.unshift(leave);
      addMockAuditLog(actorId, "Created leave request", "LeaveRequest", leave.id);
      return leave;
    }
  );
}

export async function approveLeaveRequest(id: string, actorId: string) {
  return withPrismaFallback(
    async () => {
      const leave = await prisma.leaveRequest.findUnique({
        where: {
          id
        }
      });
      if (!leave) {
        throw new RepositoryError("Leave request was not found.", 404);
      }

      const updated = await prisma.$transaction(async (tx) => {
        if (leave.status !== "APPROVED") {
          await tx.leaveBalance.upsert({
            where: {
              employeeId_leaveTypeId: {
                employeeId: leave.employeeId,
                leaveTypeId: leave.leaveTypeId
              }
            },
            update: {
              used: {
                increment: leave.days
              },
              remaining: {
                decrement: leave.days
              }
            },
            create: {
              employeeId: leave.employeeId,
              leaveTypeId: leave.leaveTypeId,
              total: leave.days,
              used: leave.days,
              remaining: 0
            }
          });
        }

        const request = await tx.leaveRequest.update({
          where: {
            id
          },
          data: {
            status: "APPROVED",
            rejectionReason: null
          },
          include: leaveRequestInclude
        });
        await tx.auditLog.create({
          data: {
            actorId,
            action: "Approved leave request",
            entityType: "LeaveRequest",
            entityId: id
          }
        });
        return request;
      });

      return mapLeaveRequest(updated);
    },
    () => {
      const leave = getMockStore().leaveRequests.find((item) => item.id === id);
      if (!leave) {
        throw new RepositoryError("Leave request was not found.", 404);
      }
      leave.status = "APPROVED";
      leave.rejectionReason = undefined;
      addMockAuditLog(actorId, "Approved leave request", "LeaveRequest", id);
      return leave;
    }
  );
}

export async function rejectLeaveRequest(id: string, rejectionReason: string | undefined, actorId: string) {
  return withPrismaFallback(
    async () => {
      const leave = await prisma.leaveRequest.findUnique({
        where: {
          id
        }
      });
      if (!leave) {
        throw new RepositoryError("Leave request was not found.", 404);
      }

      const updated = await prisma.$transaction(async (tx) => {
        if (leave.status === "APPROVED") {
          await tx.leaveBalance.update({
            where: {
              employeeId_leaveTypeId: {
                employeeId: leave.employeeId,
                leaveTypeId: leave.leaveTypeId
              }
            },
            data: {
              used: {
                decrement: leave.days
              },
              remaining: {
                increment: leave.days
              }
            }
          });
        }

        const request = await tx.leaveRequest.update({
          where: {
            id
          },
          data: {
            status: "REJECTED",
            rejectionReason: rejectionReason ?? "Rejected by manager."
          },
          include: leaveRequestInclude
        });
        await tx.auditLog.create({
          data: {
            actorId,
            action: "Rejected leave request",
            entityType: "LeaveRequest",
            entityId: id
          }
        });
        return request;
      });

      return mapLeaveRequest(updated);
    },
    () => {
      const leave = getMockStore().leaveRequests.find((item) => item.id === id);
      if (!leave) {
        throw new RepositoryError("Leave request was not found.", 404);
      }
      leave.status = "REJECTED";
      leave.rejectionReason = rejectionReason ?? "Rejected by manager.";
      addMockAuditLog(actorId, "Rejected leave request", "LeaveRequest", id);
      return leave;
    }
  );
}

export async function getPayslips(employeeId?: string | null) {
  return withPrismaFallback(
    async () => {
      const payslips = await prisma.payslip.findMany({
        where: employeeId
          ? {
              employeeId,
              visibleToEmployee: true
            }
          : undefined,
        orderBy: {
          month: "desc"
        }
      });
      return payslips.map(mapPayslip);
    },
    () => {
      const payslips = employeeId
        ? getMockStore().payslips.filter((item) => item.employeeId === employeeId && item.visibleToEmployee)
        : getMockStore().payslips;
      return payslips;
    }
  );
}

export async function getPayslipById(id: string) {
  return withPrismaFallback(
    async () => {
      const payslip = await prisma.payslip.findUnique({
        where: {
          id
        }
      });
      return payslip ? mapPayslip(payslip) : null;
    },
    () => getMockStore().payslips.find((item) => item.id === id) ?? null
  );
}

export async function createPayslip(
  input: {
    employeeId: string;
    month: string;
    grossSalary: number;
    deductions: number;
    visibleToEmployee: boolean;
  },
  actorId: string
) {
  return withPrismaFallback(
    async () => {
      const employee = await prisma.employeeProfile.findUnique({
        where: {
          id: input.employeeId
        }
      });
      if (!employee) {
        throw new RepositoryError("Employee was not found.", 404);
      }

      const payslip = await prisma.payslip.create({
        data: {
          employeeId: input.employeeId,
          month: input.month,
          grossSalary: input.grossSalary,
          deductions: input.deductions,
          netSalary: input.grossSalary - input.deductions,
          visibleToEmployee: input.visibleToEmployee
        }
      });
      await writeAuditLog(actorId, "Created payslip", "Payslip", payslip.id);
      return mapPayslip(payslip);
    },
    () => {
      const payslip: Payslip = {
        id: `pay-${Date.now().toString(36)}`,
        employeeId: input.employeeId,
        month: input.month,
        grossSalary: input.grossSalary,
        deductions: input.deductions,
        netSalary: input.grossSalary - input.deductions,
        visibleToEmployee: input.visibleToEmployee
      };
      getMockStore().payslips.unshift(payslip);
      addMockAuditLog(actorId, "Created payslip", "Payslip", payslip.id);
      return payslip;
    }
  );
}

export async function getAnnouncements() {
  return withPrismaFallback(
    async () => {
      const announcements = await prisma.announcement.findMany({
        include: announcementInclude,
        orderBy: {
          createdAt: "desc"
        }
      });
      return announcements.map(mapAnnouncement);
    },
    () => getMockStore().announcements
  );
}

export async function createAnnouncement(
  input: {
    title: string;
    body: string;
    targetDepartmentId?: string;
    published: boolean;
  },
  actorId: string
) {
  return withPrismaFallback(
    async () => {
      const announcement = await prisma.announcement.create({
        data: {
          title: input.title,
          body: input.body,
          targetDepartmentId: optional(input.targetDepartmentId),
          published: input.published,
          readCount: 0
        },
        include: announcementInclude
      });
      await writeAuditLog(actorId, "Created announcement", "Announcement", announcement.id);
      return mapAnnouncement(announcement);
    },
    () => {
      const store = getMockStore();
      const department = store.departments.find((item) => item.id === input.targetDepartmentId);
      const announcement: Announcement = {
        id: `ann-${Date.now().toString(36)}`,
        title: input.title,
        body: input.body,
        targetDepartmentId: optional(input.targetDepartmentId),
        targetLabel: department?.name ?? "All employees",
        published: input.published,
        readCount: 0,
        createdAt: new Date().toISOString()
      };
      store.announcements.unshift(announcement);
      addMockAuditLog(actorId, "Created announcement", "Announcement", announcement.id);
      return announcement;
    }
  );
}

export async function updateAnnouncement(
  id: string,
  input: {
    title?: string;
    body?: string;
    targetDepartmentId?: string;
    published?: boolean;
  },
  actorId: string
) {
  return withPrismaFallback(
    async () => {
      const announcement = await prisma.announcement.update({
        where: {
          id
        },
        data: {
          title: input.title,
          body: input.body,
          targetDepartmentId:
            input.targetDepartmentId === undefined ? undefined : optionalOrNull(input.targetDepartmentId),
          published: input.published
        },
        include: announcementInclude
      });
      await writeAuditLog(actorId, "Updated announcement", "Announcement", id);
      return mapAnnouncement(announcement);
    },
    () => {
      const announcement = getMockStore().announcements.find((item) => item.id === id);
      if (!announcement) {
        throw new RepositoryError("Announcement was not found.", 404);
      }
      Object.assign(announcement, input);
      addMockAuditLog(actorId, "Updated announcement", "Announcement", id);
      return announcement;
    }
  );
}

export async function getTasks(assigneeId?: string | null) {
  return withPrismaFallback(
    async () => {
      const tasks = await prisma.task.findMany({
        where: assigneeId
          ? {
              assigneeId
            }
          : undefined,
        include: taskInclude,
        orderBy: {
          dueDate: "asc"
        }
      });
      return tasks.map(mapTask);
    },
    () => {
      const tasks = assigneeId ? getMockStore().tasks.filter((item) => item.assigneeId === assigneeId) : getMockStore().tasks;
      return tasks;
    }
  );
}

export async function createTask(
  input: {
    title: string;
    description: string;
    assigneeId: string;
    dueDate: string;
  },
  actor: AuthUser
) {
  return withPrismaFallback(
    async () => {
      const actorEmployeeId = actor.employeeId;
      if (!actorEmployeeId) {
        throw new RepositoryError("Your user is not linked to an employee profile.", 400);
      }

      const assignee = await prisma.employeeProfile.findUnique({
        where: {
          id: input.assigneeId
        }
      });
      if (!assignee) {
        throw new RepositoryError("Assignee was not found.", 404);
      }

      const task = await prisma.task.create({
        data: {
          title: input.title,
          description: input.description,
          assigneeId: input.assigneeId,
          assignedById: actorEmployeeId,
          dueDate: new Date(input.dueDate),
          status: "PENDING"
        },
        include: taskInclude
      });
      await writeAuditLog(actor.id, "Created task", "Task", task.id);
      return mapTask(task);
    },
    () => {
      const employee = getMockStore().employees.find((item) => item.id === input.assigneeId);
      if (!employee) {
        throw new RepositoryError("Assignee was not found.", 404);
      }

      const task: Task = {
        id: `task-${Date.now().toString(36)}`,
        title: input.title,
        description: input.description,
        assigneeId: employee.id,
        assigneeName: employee.fullName,
        assignedByName: actor.name,
        dueDate: input.dueDate,
        status: "PENDING"
      };
      getMockStore().tasks.unshift(task);
      addMockAuditLog(actor.id, "Created task", "Task", task.id);
      return task;
    }
  );
}

export async function updateTaskStatus(id: string, status: Task["status"], actorId: string) {
  return withPrismaFallback(
    async () => {
      const task = await prisma.task.update({
        where: {
          id
        },
        data: {
          status
        },
        include: taskInclude
      });
      await writeAuditLog(actorId, "Updated task status", "Task", id);
      return mapTask(task);
    },
    () => {
      const task = getMockStore().tasks.find((item) => item.id === id);
      if (!task) {
        throw new RepositoryError("Task was not found.", 404);
      }
      task.status = status;
      addMockAuditLog(actorId, "Updated task status", "Task", id);
      return task;
    }
  );
}

export async function getNotificationsForUser(userId: string) {
  return withPrismaFallback(
    async () => {
      const notifications = await prisma.notification.findMany({
        where: {
          userId
        },
        orderBy: {
          createdAt: "desc"
        }
      });
      return notifications.map(mapNotification);
    },
    () => getMockStore().notifications.filter((item) => item.userId === userId)
  );
}

export async function markNotificationRead(notificationId: string, userId: string) {
  return withPrismaFallback(
    async () => {
      const notification = await prisma.notification.findFirst({
        where: {
          id: notificationId,
          userId
        }
      });
      if (!notification) {
        throw new RepositoryError("Notification was not found.", 404);
      }

      const updated = await prisma.notification.update({
        where: {
          id: notificationId
        },
        data: {
          read: true
        }
      });
      return mapNotification(updated);
    },
    () => {
      const notification = getMockStore().notifications.find(
        (item) => item.id === notificationId && item.userId === userId
      );
      if (!notification) {
        throw new RepositoryError("Notification was not found.", 404);
      }
      notification.read = true;
      return notification;
    }
  );
}

export async function getCompanySettings() {
  return withPrismaFallback(
    async () => {
      const settings = await prisma.companySettings.findFirst({
        orderBy: {
          createdAt: "asc"
        }
      });
      return settings ? mapCompanySettings(settings) : getMockStore().companySettings;
    },
    () => getMockStore().companySettings
  );
}

export async function getStore(): Promise<Store> {
  return withPrismaFallback(
    async () => {
      const [
        users,
        employees,
        departments,
        attendanceRecords,
        leaveRequests,
        leaveTypes,
        leaveBalances,
        payslips,
        announcements,
        tasks,
        notifications,
        auditLogs,
        companySettings
      ] = await Promise.all([
        prisma.user.findMany({ include: userInclude, orderBy: { name: "asc" } }),
        prisma.employeeProfile.findMany({ include: employeeInclude, orderBy: { fullName: "asc" } }),
        prisma.department.findMany({ include: departmentInclude, orderBy: { name: "asc" } }),
        prisma.attendanceRecord.findMany({ include: attendanceInclude, orderBy: [{ date: "desc" }, { createdAt: "desc" }] }),
        prisma.leaveRequest.findMany({ include: leaveRequestInclude, orderBy: { createdAt: "desc" } }),
        prisma.leaveType.findMany({ orderBy: { name: "asc" } }),
        prisma.leaveBalance.findMany({ include: leaveBalanceInclude }),
        prisma.payslip.findMany({ orderBy: { month: "desc" } }),
        prisma.announcement.findMany({ include: announcementInclude, orderBy: { createdAt: "desc" } }),
        prisma.task.findMany({ include: taskInclude, orderBy: { dueDate: "asc" } }),
        prisma.notification.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
        prisma.companySettings.findFirst({ orderBy: { createdAt: "asc" } })
      ]);

      return {
        users: users.map(mapUser),
        employees: employees.map(mapEmployee),
        departments: departments.map(mapDepartment),
        attendanceRecords: attendanceRecords.map(mapAttendance),
        leaveRequests: leaveRequests.map(mapLeaveRequest),
        leaveTypes: leaveTypes.map(mapLeaveType),
        leaveBalances: leaveBalances.map(mapLeaveBalance),
        payslips: payslips.map(mapPayslip),
        announcements: announcements.map(mapAnnouncement),
        tasks: tasks.map(mapTask),
        notifications: notifications.map(mapNotification),
        auditLogs: auditLogs.map(mapAuditLog),
        companySettings: companySettings ? mapCompanySettings(companySettings) : getMockStore().companySettings
      };
    },
    () => getMockStore()
  );
}

export async function getAnalytics(): Promise<DashboardAnalytics> {
  return withPrismaFallback(
    async () => {
      const today = toDateOnly(new Date());
      const activeEmployeesPromise = prisma.employeeProfile.count({
        where: {
          status: "ACTIVE"
        }
      });
      const todayRecordsPromise = prisma.attendanceRecord.findMany({
        where: {
          date: new Date(today)
        }
      });
      const pendingLeavePromise = prisma.leaveRequest.count({
        where: {
          status: "PENDING"
        }
      });
      const recentActivityPromise = prisma.auditLog.findMany({
        orderBy: {
          createdAt: "desc"
        },
        take: 6
      });
      const trendRecordsPromise = prisma.attendanceRecord.findMany({
        where: {
          date: {
            gte: subDays(new Date(today), 4)
          }
        },
        orderBy: {
          date: "asc"
        }
      });

      const [totalEmployees, todayRecords, pendingLeaveRequests, recentActivity, trendRecords] = await Promise.all([
        activeEmployeesPromise,
        todayRecordsPromise,
        pendingLeavePromise,
        recentActivityPromise,
        trendRecordsPromise
      ]);

      const presentStatuses = new Set(["PRESENT", "CHECKED_IN", "CHECKED_OUT"]);
      const attendanceTrend = Array.from({ length: 5 }, (_, index) => {
        const day = subDays(new Date(today), 4 - index);
        const date = toDateOnly(day);
        const dayRecords = trendRecords.filter((record) => toDateOnly(record.date) === date);
        return {
          label: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(day),
          present: dayRecords.filter((record) => presentStatuses.has(record.status)).length,
          late: dayRecords.filter((record) => record.status === "LATE").length,
          absent: dayRecords.filter((record) => record.status === "ABSENT").length
        };
      });

      return {
        totalEmployees,
        presentToday: todayRecords.filter((record) => presentStatuses.has(record.status)).length,
        absentToday: todayRecords.filter((record) => record.status === "ABSENT").length,
        lateToday: todayRecords.filter((record) => record.status === "LATE").length,
        pendingLeaveRequests,
        attendanceTrend,
        recentActivity: recentActivity.map(mapAuditLog)
      };
    },
    () => getMockAnalytics()
  );
}
