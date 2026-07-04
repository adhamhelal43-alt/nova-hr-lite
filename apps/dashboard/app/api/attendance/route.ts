import { NextRequest } from "next/server";
import { attendanceCorrectionSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createAttendanceCorrection, getAttendanceRecords, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["MANAGER"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  return ok(await getAttendanceRecords());
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = attendanceCorrectionSchema.parse(await request.json());
    const record = await createAttendanceCorrection(input, auth.user.id);
    return ok(record, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
