"use client";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/profile";

export default function FolioFooter() {
  return (
    <footer
      className="relative overflow-hidden py-5"
      style={{
        background: "#020617",
        borderTop: "1px solid rgba(56, 189, 248, 0.16)",
      }}
    >
      {/* Subtle 1px Top Signal Shimmer Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.55) 35%, rgba(45, 212, 191, 0.6) 50%, rgba(59, 130, 246, 0.55) 65%, transparent 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-[12px] text-slate-400">
          <span className="font-medium text-slate-300">© 2026 {PROFILE.name}</span>
          <span className="text-slate-600">·</span>
          <span>Data Engineer &amp; Analytics Engineer</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[12px] mono text-slate-400">
          <a href={PROFILE.githubHref} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
            GitHub
          </a>
          <span className="text-slate-700">·</span>
          <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
            LinkedIn
          </a>
          <span className="text-slate-700">·</span>
          <a href={PROFILE.emailHref} className="hover:text-sky-400 transition-colors">
            Email
          </a>
          <a
            href="#top"
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] text-slate-300 hover:text-sky-300 transition-colors"
            style={{
              background: "rgba(8, 19, 44, 0.65)",
              border: "1px solid rgba(56, 189, 248, 0.22)",
            }}
          >
            Top <ArrowUp size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
