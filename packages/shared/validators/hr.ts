import { z } from "zod";

export const roleSchema = z.enum(["EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"]);

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const employeeSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  jobTitle: z.string().min(2),
  departmentId: z.string().min(1),
  managerId: z.string().optional(),
  salaryMonthly: z.coerce.number().nonnegative(),
  startDate: z.string().min(1)
});

export const departmentSchema = z.object({
  name: z.string().min(2),
  managerId: z.string().optional()
});

export const attendanceCheckInSchema = z.object({
  employeeId: z.string().min(1),
  notes: z.string().max(500).optional(),
  locationLabel: z.string().max(120).optional()
});

export const attendanceCheckOutSchema = z.object({
  employeeId: z.string().min(1)
});

export const attendanceCorrectionSchema = z.object({
  employeeId: z.string().min(1),
  date: z.string().min(1),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  status: z.enum(["PRESENT", "LATE", "ABSENT", "CHECKED_IN", "CHECKED_OUT"]),
  notes: z.string().max(500).optional()
});

export const leaveRequestSchema = z.object({
  employeeId: z.string().min(1),
  leaveTypeCode: z.enum(["ANNUAL", "SICK", "UNPAID"]),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  reason: z.string().min(3),
  attachmentName: z.string().optional()
});

export const leaveDecisionSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED"]),
  rejectionReason: z.string().optional()
});

export const leaveRejectionSchema = z.object({
  rejectionReason: z.string().max(500).optional()
});

export const leaveTypeSchema = z.object({
  code: z.enum(["ANNUAL", "SICK", "UNPAID"]),
  name: z.string().min(2),
  annualAllowance: z.coerce.number().int().nonnegative(),
  requiresAttachment: z.boolean().default(false)
});

export const payslipSchema = z.object({
  employeeId: z.string().min(1),
  month: z.string().min(1),
  grossSalary: z.coerce.number().nonnegative(),
  deductions: z.coerce.number().nonnegative(),
  visibleToEmployee: z.boolean().default(true)
});

export const announcementSchema = z.object({
  title: z.string().min(3),
  body: z.string().min(5),
  targetDepartmentId: z.string().optional(),
  published: z.boolean().default(false)
});

export const taskSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(3),
  assigneeId: z.string().min(1),
  dueDate: z.string().min(1)
});

export const taskStatusSchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"])
});

export const notificationReadSchema = z.object({
  notificationId: z.string().min(1)
});

export type LoginInput = z.infer<typeof loginSchema>;
export type EmployeeInput = z.infer<typeof employeeSchema>;
export type DepartmentInput = z.infer<typeof departmentSchema>;
export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
