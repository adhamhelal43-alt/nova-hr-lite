import { ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export default function UnauthorizedPage() {
  return (
    <div>
      <PageHeader
        title="Access restricted"
        description="Your account does not have permission to open this dashboard section."
      />
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 text-center shadow-sm">
        <ShieldAlert className="mx-auto h-10 w-10 text-[#DC2626]" />
        <h2 className="mt-4 text-xl font-black text-[#0F2447]">Ask an HR admin for access</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm font-semibold leading-6 text-[#667085]">
          NOVA HR Lite protects employee, payroll, and administration records by role. Sign in with a manager, HR
          admin, or super admin account to continue.
        </p>
      </div>
    </div>
  );
}
