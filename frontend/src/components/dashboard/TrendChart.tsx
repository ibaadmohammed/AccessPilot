
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jul", score: 58 },
  { month: "Aug", score: 64 },
  { month: "Sep", score: 61 },
  { month: "Oct", score: 73 },
  { month: "Nov", score: 78 },
  { month: "Dec", score: 86 },
];

export default function TrendChart() {
  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#111412] p-6">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold text-white">
            Accessibility Trend
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Average accessibility score over time
          </p>
        </div>

        <span className="w-fit rounded-lg border border-green-500/15 bg-green-500/[0.08] px-3 py-1.5 text-xs font-medium text-green-400">
          Last 6 months
        </span>
      </div>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#252b27"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 11 }}
              tickFormatter={(value) => `${value}%`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#171c18",
                border: "1px solid #303832",
                borderRadius: "12px",
                color: "#fff",
                fontSize: "12px",
              }}
              formatter={(value) => [`${value}%`, "Accessibility Score"]}
            />

            <Area
              type="monotone"
              dataKey="score"
              stroke="#22c55e"
              strokeWidth={3}
              fill="url(#scoreGradient)"
              activeDot={{
                r: 6,
                fill: "#22c55e",
                stroke: "#111412",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
