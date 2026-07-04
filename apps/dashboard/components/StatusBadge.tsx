export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const classes =
    normalized.includes("approved") || normalized.includes("present") || normalized.includes("active") || normalized.includes("done")
      ? "bg-green-50 text-green-700"
      : normalized.includes("rejected") || normalized.includes("absent") || normalized.includes("disabled")
        ? "bg-red-50 text-red-700"
        : normalized.includes("late") || normalized.includes("pending")
          ? "bg-amber-50 text-amber-700"
          : "bg-blue-50 text-blue-700";

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${classes}`}>
      {status.replace("_", " ")}
    </span>
  );
}
