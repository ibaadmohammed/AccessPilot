
import {
  LayoutDashboard,
  Globe,
  ScanSearch,
  History,
  FileText,
  Settings,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [{ name: "Dashboard", path: "/", icon: LayoutDashboard }],
  },
  {
    title: "ACCESSIBILITY",
    items: [
      { name: "My Websites", path: "/websites", icon: Globe },
      { name: "Website Scanner", path: "/scanner", icon: ScanSearch },
      { name: "Scan History", path: "/history", icon: History },
      { name: "Reports", path: "/reports", icon: FileText },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-4 top-5 z-[60] rounded-lg bg-[#151a16] p-2 text-white lg:hidden"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-white/[0.06] bg-[#0d0f0e] transition-all duration-300 ${
          collapsed ? "w-[76px]" : "w-[250px]"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/[0.06] px-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500 text-black">
            <ShieldCheck size={22} strokeWidth={2.5} />
          </div>

          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">
                Access<span className="text-green-400">Pilot</span>
              </h1>
              <p className="text-[10px] tracking-[2px] text-zinc-500">
                ACCESSIBILITY PLATFORM
              </p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-8 overflow-y-auto px-3 py-7">
          {navigation.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-zinc-600">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      title={collapsed ? item.name : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all ${
                          isActive
                            ? "bg-green-500/10 text-green-400"
                            : "text-zinc-500 hover:bg-white/[0.04] hover:text-white"
                        }`
                      }
                    >
                      <Icon size={18} />
                      {!collapsed && <span>{item.name}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/[0.06] p-3">
          <NavLink
            to="/settings"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] text-zinc-500 transition hover:bg-white/[0.04] hover:text-white"
          >
            <Settings size={18} />
            {!collapsed && "Settings"}
          </NavLink>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mt-2 hidden w-full items-center gap-3 rounded-xl px-3 py-3 text-zinc-500 transition hover:bg-white/[0.04] hover:text-white lg:flex"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && (
              <span className="text-xs">Collapse sidebar</span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
