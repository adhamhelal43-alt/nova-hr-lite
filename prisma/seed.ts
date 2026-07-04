import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  announcements,
  attendanceRecords,
  companySettings,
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

const prisma = new PrismaClient();

const demoPassword = "Password123!";

function dateOnly(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function main() {
  const passwordHash = await bcrypt.hash(demoPassword, 10);
  const attendanceDate = new Date();
  attendanceDate.setHours(0, 0, 0, 0);
  const attendanceDateLabel = dateOnly(attendanceDate);

  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.task.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.payslip.deleteMany();
  await prisma.leaveRequest.deleteMany();
  await prisma.leaveBalance.deleteMany();
  await prisma.leaveType.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.employeeProfile.deleteMany();
  await prisma.department.deleteMany();
  await prisma.user.deleteMany();
  await prisma.companySettings.deleteMany();

  for (const user of users) {
    await prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        status: user.status,
        preferredLanguage: user.preferredLanguage,
        passwordHash
      }
    });
  }

  for (const department of departments) {
    await prisma.department.create({
      data: {
        id: department.id,
        name: department.name
      }
    });
  }

  for (const employee of employees) {
    await prisma.employeeProfile.create({
      data: {
        id: employee.id,
        userId: employee.userId,
        employeeNo: employee.employeeNo,
        fullName: employee.fullName,
        jobTitle: employee.jobTitle,
        departmentId: employee.departmentId,
        phone: employee.phone,
        location: employee.location,
        salaryMonthly: employee.salaryMonthly,
        status: employee.status,
        startDate: new Date(employee.startDate),
        emergencyName: employee.emergencyContact.name,
        emergencyRelation: employee.emergencyContact.relation,
        emergencyPhone: employee.emergencyContact.phone,
        documents: employee.documents
      }
    });
  }

  for (const employee of employees.filter((item) => item.managerId)) {
    await prisma.employeeProfile.update({
      where: { id: employee.id },
      data: { managerId: employee.managerId }
    });
  }

  for (const department of departments.filter((item) => item.managerId)) {
    await prisma.department.update({
      where: { id: department.id },
      data: { managerId: department.managerId }
    });
  }

  for (const leaveType of leaveTypes) {
    await prisma.leaveType.create({
      data: {
        id: leaveType.id,
        code: leaveType.code,
        name: leaveType.name,
        annualAllowance: leaveType.annualAllowance,
        requiresAttachment: leaveType.requiresAttachment
      }
    });
  }

  for (const balance of leaveBalances) {
    const leaveType = leaveTypes.find((item) => item.code === balance.leaveTypeCode);
    if (!leaveType) continue;

    await prisma.leaveBalance.create({
      data: {
        id: balance.id,
        employeeId: balance.employeeId,
        leaveTypeId: leaveType.id,
        total: balance.total,
        used: balance.used,
        remaining: balance.remaining
      }
    });
  }

  for (const record of attendanceRecords) {
    await prisma.attendanceRecord.create({
      data: {
        id: record.id,
        employeeId: record.employeeId,
        date: attendanceDate,
        checkIn: record.checkIn ? new Date(`${attendanceDateLabel}T${record.checkIn}:00`) : undefined,
        checkOut: record.checkOut ? new Date(`${attendanceDateLabel}T${record.checkOut}:00`) : undefined,
        status: record.status,
        notes: record.notes,
        locationLabel: record.locationLabel
      }
    });
  }

  for (const request of leaveRequests) {
    const leaveType = leaveTypes.find((item) => item.code === request.leaveTypeCode);
    if (!leaveType) continue;

    await prisma.leaveRequest.create({
      data: {
        id: request.id,
        employeeId: request.employeeId,
        leaveTypeId: leaveType.id,
        startDate: new Date(request.startDate),
        endDate: new Date(request.endDate),
        days: request.days,
        reason: request.reason,
        attachmentName: request.attachmentName,
        status: request.status,
        rejectionReason: request.rejectionReason
      }
    });
  }

  for (const payslip of payslips) {
    await prisma.payslip.create({
      data: {
        id: payslip.id,
        employeeId: payslip.employeeId,
        month: payslip.month,
        grossSalary: payslip.grossSalary,
        deductions: payslip.deductions,
        netSalary: payslip.netSalary,
        pdfUrl: payslip.pdfUrl,
        visibleToEmployee: payslip.visibleToEmployee
      }
    });
  }

  for (const announcement of announcements) {
    await prisma.announcement.create({
      data: {
        id: announcement.id,
        title: announcement.title,
        body: announcement.body,
        targetDepartmentId: announcement.targetDepartmentId,
        published: announcement.published,
        readCount: announcement.readCount,
        createdAt: new Date(announcement.createdAt)
      }
    });
  }

  for (const task of tasks) {
    await prisma.task.create({
      data: {
        id: task.id,
        title: task.title,
        description: task.description,
        assigneeId: task.assigneeId,
        assignedById: "emp-003",
        dueDate: new Date(task.dueDate),
        status: task.status
      }
    });
  }

  for (const notification of notifications) {
    await prisma.notification.create({
      data: {
        id: notification.id,
        userId: notification.userId,
        type: notification.type,
        title: notification.title,
        body: notification.body,
        read: notification.read,
        createdAt: new Date(notification.createdAt)
      }
    });
  }

  await prisma.companySettings.create({
    data: {
      id: companySettings.id,
      companyName: companySettings.companyName,
      logoUrl: companySettings.logoUrl,
      workingDays: companySettings.workingDays,
      workingHoursStart: companySettings.workingHoursStart,
      workingHoursEnd: companySettings.workingHoursEnd,
      defaultLanguage: companySettings.defaultLanguage,
      attendancePolicy: companySettings.attendancePolicy,
      leavePolicy: companySettings.leavePolicy
    }
  });

  await prisma.auditLog.createMany({
    data: [
      {
        actorId: "user-hr-admin",
        action: "Seeded NOVA HR Lite demo data",
        entityType: "System",
        entityId: "seed"
      },
      {
        actorId: "user-manager-1",
        action: "Prepared manager approval queue",
        entityType: "LeaveRequest",
        entityId: "leave-001"
      }
    ]
  });

  console.log(`Seed complete. Test password for all users: ${demoPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
