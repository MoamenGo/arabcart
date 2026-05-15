import type { ReactNode } from "react";

export function StatCard({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-500">{label}</span>
        <span className="text-primary-700">{icon}</span>
      </div>
      <div className="mt-3 text-2xl font-black text-slate-950">{value}</div>
    </div>
  );
}
