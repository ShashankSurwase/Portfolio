"use client";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/profile";

const LOGO = "/Portfolio/logos";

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
        <p className="text-center sm:text-left text-[12px] text-slate-400">
          © 2026 <span className="font-medium text-slate-300">{PROFILE.name}</span>. All rights reserved.
        </p>

        {/* Clean Icon-Only Logo Links + Top Button */}
        <div className="flex items-center justify-center gap-2.5">
          <a
            href={PROFILE.emailHref}
            aria-label="Email"
            title={PROFILE.email}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:border-sky-400 hover:bg-sky-950/50"
            style={{
              background: "rgba(8, 19, 44, 0.65)",
              border: "1px solid rgba(56, 189, 248, 0.22)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${LOGO}/gmail.svg`} alt="Email" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
          </a>

          <a
            href={PROFILE.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:border-sky-400 hover:bg-sky-950/50"
            style={{
              background: "rgba(8, 19, 44, 0.65)",
              border: "1px solid rgba(56, 189, 248, 0.22)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${LOGO}/linkedin.svg`} alt="LinkedIn" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
          </a>

          <a
            href={PROFILE.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:border-sky-400 hover:bg-sky-950/50"
            style={{
              background: "rgba(8, 19, 44, 0.65)",
              border: "1px solid rgba(56, 189, 248, 0.22)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${LOGO}/github.svg`} alt="GitHub" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
          </a>

          <a
            href="#top"
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11.5px] mono text-slate-300 hover:text-sky-300 hover:border-sky-400 transition-colors"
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
