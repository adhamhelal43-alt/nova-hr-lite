export function PageHeader({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-[#0F2447]">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-[#667085]">{description}</p>
      </div>
      {action}
    </div>
  );
}
