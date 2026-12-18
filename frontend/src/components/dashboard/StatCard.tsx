
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  description: string;
}

export default function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  description,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#111412] p-5 transition-all duration-300 hover:border-green-500/20 hover:bg-[#141815]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-400">{title}</p>
        <div className="rounded-xl border border-green-500/10 bg-green-500/[0.08] p-2.5 text-green-400">
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            {value}
          </h2>
          <p className="mt-1 text-xs text-zinc-500">{description}</p>
        </div>

        <div
          className={`mb-1 flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${
            positive
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {change}
        </div>
      </div>
    </div>
  );
}
