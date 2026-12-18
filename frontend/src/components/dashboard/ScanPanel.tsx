
import { useState } from "react";
import {
  Globe,
  ScanSearch,
  ArrowRight,
  ShieldCheck,
  Lock,
} from "lucide-react";

export default function ScanPanel() {
  const [url, setUrl] = useState("");

  const handleScan = () => {
    if (!url.trim()) return;

    // Scanner API integration will be added in a later phase.
    alert("Website scanning will be connected to the backend soon!");
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-green-500/15 bg-[#111713] p-7">
      <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-green-500/[0.07] blur-[90px]" />

      <div className="relative">
        <div className="mb-5 flex items-center gap-2">
          <div className="rounded-lg bg-green-500/10 p-2 text-green-400">
            <ScanSearch size={20} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[1.5px] text-green-400">
            Accessibility Scanner
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white">
          Make the web accessible.
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
          Enter any public website URL and discover accessibility issues,
          understand WCAG violations, and find ways to improve your website.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Globe
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleScan();
              }}
              placeholder="https://example.com"
              className="h-13 w-full rounded-xl border border-white/[0.08] bg-[#090b0a] pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/50"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={!url.trim()}
            className="flex h-13 items-center justify-center gap-2 rounded-xl bg-green-500 px-6 text-sm font-bold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Scan Website
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-[11px] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-green-400" />
            WCAG analysis
          </span>
          <span className="flex items-center gap-1.5">
            <Lock size={14} className="text-green-400" />
            Secure scanning
          </span>
          <span>AI-powered recommendations coming soon</span>
        </div>
      </div>
    </section>
  );
}
