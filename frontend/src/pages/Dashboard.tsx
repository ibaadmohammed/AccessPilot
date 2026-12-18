
import {
  Globe,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Activity,
  ArrowUpRight,
  ExternalLink,
  Clock3,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatCard from "../components/dashboard/StatCard";
import ScanPanel from "../components/dashboard/ScanPanel";
import TrendChart from "../components/dashboard/TrendChart";

const recentScans = [
  {
    domain: "example.com",
    date: "Just now",
    score: 94,
    status: "Completed",
    issues: 3,
  },
  {
    domain: "portfolio.dev",
    date: "2 hours ago",
    score: 82,
    status: "Completed",
    issues: 12,
  },
  {
    domain: "store.demo",
    date: "Yesterday",
    score: 67,
    status: "Completed",
    issues: 28,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#090b0a] text-white">
      <Sidebar />

     <div className="ml-0 min-h-screen transition-all lg:ml-[250px]">
        <Topbar />

        <main className="mx-auto max-w-[1600px] space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-zinc-500">
                Friday, December 18, 2026
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Dashboard<span className="text-green-400">.</span>
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Monitor your website accessibility and track improvements.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
              <Activity size={16} className="text-green-400" />
              <span className="text-xs text-zinc-400">
                Your workspace overview
              </span>
            </div>
          </div>

          <ScanPanel />

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Websites Scanned"
              value="24"
              change="+12.5%"
              positive={true}
              icon={Globe}
              description="Compared to last month"
            />
            <StatCard
              title="Accessibility Score"
              value="86%"
              change="+8.2%"
              positive={true}
              icon={ShieldCheck}
              description="Average across websites"
            />
            <StatCard
              title="Total Violations"
              value="143"
              change="-6.4%"
              positive={true}
              icon={AlertTriangle}
              description="Issues detected"
            />
            <StatCard
              title="Issues Resolved"
              value="98"
              change="+18.2%"
              positive={true}
              icon={CheckCircle2}
              description="Successfully addressed"
            />
          </section>
        <TrendChart />
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111412] xl:col-span-2">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
                <div>
                  <h2 className="font-semibold text-white">Recent Scans</h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Your latest website accessibility audits
                  </p>
                </div>

                <button className="flex items-center gap-2 text-xs font-medium text-green-400 transition hover:text-green-300">
                  View all <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/[0.05] text-[10px] uppercase tracking-wider text-zinc-600">
                      <th className="px-6 py-4 font-medium">Website</th>
                      <th className="px-6 py-4 font-medium">Score</th>
                      <th className="px-6 py-4 font-medium">Violations</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentScans.map((scan) => (
                      <tr
                        key={scan.domain}
                        className="border-b border-white/[0.04] last:border-0 transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-white/[0.05] p-2 text-zinc-400">
                              <Globe size={15} />
                            </div>
                            <span className="text-sm font-medium text-zinc-200">
                              {scan.domain}
                            </span>
                            <ExternalLink
                              size={12}
                              className="text-zinc-600"
                            />
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`text-sm font-semibold ${
                              scan.score >= 90
                                ? "text-green-400"
                                : scan.score >= 75
                                  ? "text-yellow-400"
                                  : "text-red-400"
                            }`}
                          >
                            {scan.score}%
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-zinc-400">
                          {scan.issues}
                        </td>

                        <td className="px-6 py-5">
                          <span className="rounded-full border border-green-500/15 bg-green-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-green-400">
                            {scan.status}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-xs text-zinc-500">
                          {scan.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#111412] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-white">
                    Accessibility Health
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Overall workspace score
                  </p>
                </div>
                <ShieldCheck size={19} className="text-green-400" />
              </div>

              <div className="flex flex-col items-center py-8">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full">
                  <svg
                    className="absolute inset-0 -rotate-90"
                    viewBox="0 0 160 160"
                  >
                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      fill="none"
                      stroke="#252b27"
                      strokeWidth="10"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="427"
                      strokeDashoffset="59.8"
                    />
                  </svg>

                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">86</p>
                    <p className="text-xs text-zinc-500">out of 100</p>
                  </div>
                </div>

                <span className="mt-4 rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-400">
                  Good accessibility
                </span>
              </div>

              <div className="space-y-4 border-t border-white/[0.06] pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Critical issues</span>
                  <span className="font-semibold text-red-400">12</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Serious issues</span>
                  <span className="font-semibold text-orange-400">31</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Moderate issues</span>
                  <span className="font-semibold text-yellow-400">45</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Minor issues</span>
                  <span className="font-semibold text-blue-400">55</span>
                </div>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-center gap-2 pb-2 text-[11px] text-zinc-600">
            <Clock3 size={12} />
            AccessPilot · Discover. Analyze. Improve.
          </div>
        </main>
      </div>
    </div>
  );
}
