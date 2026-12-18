
import { Bell, Search, ChevronDown, Command } from "lucide-react";

export default function Topbar() {
  return (
<header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.06] bg-[#090b0a]/90 pl-16 pr-4 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            placeholder="Search anything..."
            className="h-10 w-72 rounded-xl border border-white/[0.07] bg-white/[0.03] pl-10 pr-14 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/40"
          />
          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-zinc-500">
            <Command size={10} /> K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.06] px-3 py-1.5 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <span className="text-[11px] font-medium text-green-400">
            All systems operational
          </span>
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
        >
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-[#090b0a] bg-green-400" />
        </button>

        <div className="flex cursor-pointer items-center gap-3 border-l border-white/[0.08] pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-emerald-700 text-sm font-bold text-black">
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white">Admin</p>
            <p className="text-[10px] text-zinc-500">Free Plan</p>
          </div>
          <ChevronDown size={14} className="hidden text-zinc-500 sm:block" />
        </div>
      </div>
    </header>
  );
}
