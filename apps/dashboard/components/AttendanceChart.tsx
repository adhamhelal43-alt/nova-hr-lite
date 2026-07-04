"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function AttendanceChart({
  data
}: {
  data: { label: string; present: number; late: number; absent: number }[];
}) {
  return (
    <div className="h-72 rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-black text-[#0F2447]">Attendance trend</h3>
        <p className="text-sm font-semibold text-[#667085]">Present, late, and absent employees this week</p>
      </div>
      <ResponsiveContainer height="78%" width="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="#EEF2F7" vertical={false} />
          <XAxis axisLine={false} dataKey="label" tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "#F5F7FB" }} />
          <Bar dataKey="present" fill="#2563EB" radius={[8, 8, 0, 0]} />
          <Bar dataKey="late" fill="#38BDF8" radius={[8, 8, 0, 0]} />
          <Bar dataKey="absent" fill="#F97316" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
