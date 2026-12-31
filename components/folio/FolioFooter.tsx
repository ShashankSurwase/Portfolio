"use client";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/profile";

export default function FolioFooter() {
  return (
    <footer className="relative overflow-hidden pt-16 pb-10" style={{ borderTop: "1px solid var(--fo-border)" }}>
      {/* Digital Earth / Network Horizon SVG Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-52 overflow-hidden opacity-80">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <radialGradient id="earthGlow" cx="50%" cy="100%" r="70%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#2563eb" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="horizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="240" fill="url(#earthGlow)" />
          {/* Curved digital horizon arcs */}
          <path d="M-80 230 Q720 45 1520 230" fill="none" stroke="url(#horizonArc)" strokeWidth="2.2" />
          <path d="M80 240 Q720 95 1360 240" fill="none" stroke="url(#horizonArc)" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 8" />
          {/* Connected node dots along horizon */}
          <circle cx="310" cy="162" r="3" fill="#38bdf8" />
          <circle cx="540" cy="138" r="3.5" fill="#60a5fa" />
          <circle cx="720" cy="132" r="4.5" fill="#ffffff" />
          <circle cx="910" cy="140" r="3.5" fill="#38bdf8" />
          <circle cx="1140" cy="164" r="3" fill="#8b5cf6" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-[13px] fo-ink font-semibold">
            © 2026 {PROFILE.name} · Data Engineer &amp; Analytics Engineer
          </p>
          <p className="text-[12px] fo-muted mt-0.5">
            All client work anonymised for confidentiality · Built for live production clarity
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[12.5px] mono">
          <a href={PROFILE.githubHref} target="_blank" rel="noopener noreferrer" className="fo-navlink !px-2.5 !py-1">
            GitHub
          </a>
          <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" className="fo-navlink !px-2.5 !py-1">
            LinkedIn
          </a>
          <a href={PROFILE.emailHref} className="fo-navlink !px-2.5 !py-1">
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 fo-btn-light !py-1.5 !px-3 !text-[12px] !rounded-full"
          >
            Top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
